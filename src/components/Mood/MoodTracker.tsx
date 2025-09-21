import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Sparkles } from 'lucide-react';
import { MoodEntry } from '../../types';
import { storageService } from '../../services/storageService';
import { geminiService } from '../../services/geminiService';
import { v4 as uuidv4 } from 'uuid';

const MoodTracker: React.FC = () => {
  const [todaysMood, setTodaysMood] = useState<MoodEntry | null>(null);
  const [selectedMood, setSelectedMood] = useState<number>(3);
  const [moodNote, setMoodNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);

  const moodOptions = [
    { value: 1, emoji: '😢', label: 'Very Sad', color: 'bg-red-100 text-red-800' },
    { value: 2, emoji: '😔', label: 'Sad', color: 'bg-orange-100 text-orange-800' },
    { value: 3, emoji: '😐', label: 'Okay', color: 'bg-yellow-100 text-yellow-800' },
    { value: 4, emoji: '😊', label: 'Good', color: 'bg-green-100 text-green-800' },
    { value: 5, emoji: '😄', label: 'Great', color: 'bg-blue-100 text-blue-800' }
  ];

  useEffect(() => {
    const todayEntry = storageService.getTodaysMoodEntry();
    setTodaysMood(todayEntry);
    
    if (todayEntry) {
      setSelectedMood(todayEntry.mood);
      setMoodNote(todayEntry.note || '');
      setAiInsight(todayEntry.aiInsight || '');
    }

    const history = storageService.getMoodEntries().slice(-7);
    setMoodHistory(history);
  }, []);

  const handleSubmitMood = async () => {
    setIsSubmitting(true);
    
    try {
      const insight = await geminiService.getMoodInsight(selectedMood, moodNote);
      
      const moodEntry: MoodEntry = {
        id: uuidv4(),
        userId: 'current-user',
        mood: selectedMood,
        moodEmoji: moodOptions.find(m => m.value === selectedMood)?.emoji || '😐',
        note: moodNote,
        timestamp: new Date(),
        aiInsight: insight
      };

      storageService.saveMoodEntry(moodEntry);
      setTodaysMood(moodEntry);
      setAiInsight(insight);
      
      const updatedHistory = storageService.getMoodEntries().slice(-7);
      setMoodHistory(updatedHistory);
      
    } catch (error) {
      console.error('Error submitting mood:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedMoodOption = moodOptions.find(m => m.value === selectedMood);

  return (
    <div className="p-4 sm:p-6 space-y-6 sm:space-y-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Today's Mood Check-in */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="modern-card"
      >
        <div className="flex-between mb-6 sm:mb-8">
          <div>
            <h2 className="heading-sm sm:heading-md">How are you feeling today?</h2>
            <p className="body-sm sm:body-md mt-2">
              {new Date().toLocaleDateString('en-IN', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <div className="p-2 sm:p-3 bg-blue-100 rounded-full">
            <Calendar size={20} className="text-blue-600 sm:size-6" />
          </div>
        </div>

        {/* Mood Selection */}
        <div className="space-y-5 sm:space-y-6">
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {moodOptions.map((mood) => (
              <motion.button
                key={mood.value}
                onClick={() => setSelectedMood(mood.value)}
                className={`p-3 sm:p-5 rounded-xl sm:rounded-2xl text-center transition-all duration-300 ease-in-out shadow-sm hover:shadow-md ${
                  selectedMood === mood.value
                    ? 'ring-2 sm:ring-4 ring-blue-500 bg-blue-50 scale-105'
                    : 'hover:bg-gray-50'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{mood.emoji}</div>
                <div className="body-xs font-semibold text-gray-700">{mood.label}</div>
              </motion.button>
            ))}
          </div>

          {selectedMoodOption && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className={`p-4 sm:p-5 rounded-xl sm:rounded-2xl ${selectedMoodOption.color} shadow-md`}
            >
              <div className="flex-start">
                <span className="text-2xl sm:text-3xl mr-3 sm:mr-4">{selectedMoodOption.emoji}</span>
                <span className="font-bold text-base sm:text-lg">Feeling {selectedMoodOption.label.toLowerCase()}</span>
              </div>
            </motion.div>
          )}

          {/* Mood Note */}
          <div className="form-field">
            <label className="form-label">
              What's on your mind? (optional)
            </label>
            <textarea
              value={moodNote}
              onChange={(e) => setMoodNote(e.target.value)}
              placeholder="Share what's affecting your mood today..."
              className="modern-input min-h-[100px] sm:min-h-[120px]"
              maxLength={500}
            />
            <p className="body-xs text-gray-500 mt-2">{moodNote.length}/500</p>
          </div>

          {/* Submit Button */}
          <motion.button
            onClick={handleSubmitMood}
            disabled={isSubmitting || todaysMood !== null}
            className={`w-full py-3 sm:py-4 rounded-xl font-bold transition-all duration-300 ease-in-out shadow-lg ${
              todaysMood
                ? 'bg-green-100 text-green-800 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl'
            }`}
            whileTap={{ scale: 0.98 }}
          >
            {isSubmitting ? (
              <div className="flex-center">
                <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2 sm:mr-3" />
                <span className="text-sm sm:text-base">Generating insights...</span>
              </div>
            ) : todaysMood ? (
              '✅ Today\'s mood recorded'
            ) : (
              'Record My Mood'
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* AI Insight */}
      {aiInsight && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-purple-100 shadow-lg"
        >
          <div className="flex-start mb-3 sm:mb-4">
            <div className="p-2 sm:p-3 bg-purple-100 rounded-full mr-2 sm:mr-3">
              <Sparkles size={20} className="text-purple-600 sm:size-6" />
            </div>
            <h3 className="font-bold text-purple-800 text-lg sm:text-xl">AI Insight</h3>
          </div>
          <p className="text-purple-700 body-sm sm:body-md leading-relaxed">{aiInsight}</p>
        </motion.div>
      )}

      {/* Mood Trends */}
      {moodHistory.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="modern-card"
        >
          <div className="flex-start mb-4 sm:mb-6">
            <div className="p-2 sm:p-3 bg-green-100 rounded-full mr-2 sm:mr-3">
              <TrendingUp size={20} className="text-green-600 sm:size-6" />
            </div>
            <h3 className="font-bold text-gray-800 text-lg sm:text-xl">Your Mood Journey</h3>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            {moodHistory.reverse().map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                <div className="flex-start">
                  <span className="text-2xl sm:text-3xl mr-3 sm:mr-4">{entry.moodEmoji}</span>
                  <div>
                    <p className="font-bold text-gray-800 text-sm sm:text-base">
                      {moodOptions.find(m => m.value === entry.mood)?.label}
                    </p>
                    <p className="body-sm sm:body-md text-gray-500">
                      {entry.timestamp.toLocaleDateString('en-IN')}
                    </p>
                  </div>
                </div>
                <div className={`px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold ${
                  moodOptions.find(m => m.value === entry.mood)?.color
                }`}>
                  {entry.mood}/5
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default MoodTracker;