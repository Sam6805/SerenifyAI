import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wind, 
  BookOpen, 
  Brain, 
  Play, 
  CheckCircle, 
  Clock, 
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { WellnessActivity } from '../../types';
import { geminiService } from '../../services/geminiService';
import { storageService } from '../../services/storageService';

const WellnessActivities: React.FC = () => {
  const [selectedActivity, setSelectedActivity] = useState<WellnessActivity | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [completedActivities, setCompletedActivities] = useState<WellnessActivity[]>([]);
  const [streak, setStreak] = useState(0);

  const activityTypes = [
    {
      type: 'breathing' as const,
      icon: Wind,
      title: 'Breathing Exercise',
      description: 'Calm your mind with guided breathing',
      color: 'bg-blue-50 border-blue-200 text-blue-800',
      iconColor: 'text-blue-600'
    },
    {
      type: 'journaling' as const,
      icon: BookOpen,
      title: 'Journaling Prompt',
      description: 'Reflect and process your thoughts',
      color: 'bg-green-50 border-green-200 text-green-800',
      iconColor: 'text-green-600'
    },
    {
      type: 'mindfulness' as const,
      icon: Brain,
      title: 'Mindfulness Exercise',
      description: 'Practice being present in the moment',
      color: 'bg-purple-50 border-purple-200 text-purple-800',
      iconColor: 'text-purple-600'
    }
  ];

  useEffect(() => {
    const completed = storageService.getCompletedActivities();
    setCompletedActivities(completed);
    const currentStreak = storageService.getActivityStreak();
    setStreak(currentStreak);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
    }
    return () => clearTimeout(timer);
  }, [isActive, timeLeft]);

  const generateActivity = async (type: WellnessActivity['type']) => {
    setIsGenerating(true);
    try {
      const userMoodEntry = storageService.getTodaysMoodEntry();
      const mood = userMoodEntry?.mood || 3;
      
      const activity = await geminiService.generateWellnessActivity(mood, [type]);
      setSelectedActivity(activity);
      setCurrentStep(0);
    } catch (error) {
      console.error('Error generating activity:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const startActivity = () => {
    if (selectedActivity) {
      setTimeLeft(selectedActivity.duration * 60);
      setIsActive(true);
    }
  };

  const completeActivity = () => {
    if (selectedActivity) {
      const completedActivity: WellnessActivity = {
        ...selectedActivity,
        completed: true,
        id: Date.now().toString()
      };
      
      storageService.saveCompletedActivity(completedActivity);
      setCompletedActivities(prev => [completedActivity, ...prev]);
      setStreak(prev => prev + 1);
      setSelectedActivity(null);
      setCurrentStep(0);
      setIsActive(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 sm:space-y-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Streak Counter */}
      {streak > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-yellow-200 shadow-lg"
        >
          <div className="flex-center">
            <div className="p-2 sm:p-3 bg-yellow-100 rounded-full mr-2 sm:mr-3">
              <Sparkles className="text-yellow-600" size={20} />
            </div>
            <span className="font-bold text-yellow-800 text-base sm:text-xl">
              {streak} day streak! Keep it up! 🔥
            </span>
          </div>
        </motion.div>
      )}

      {!selectedActivity ? (
        <>
          {/* Activity Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="modern-card"
          >
            <h2 className="heading-sm sm:heading-md mb-2">Choose Your Wellness Activity</h2>
            <p className="body-sm sm:body-md mb-6 sm:mb-8">
              AI will personalize the activity based on your current mood
            </p>

            <div className="grid gap-4 sm:gap-5">
              {activityTypes.map(({ type, icon: Icon, title, description, color, iconColor }) => (
                <motion.button
                  key={type}
                  onClick={() => generateActivity(type)}
                  disabled={isGenerating}
                  className={`p-4 sm:p-5 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 ease-in-out hover:shadow-lg ${color} ${
                    isGenerating ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex-start">
                    <div className={`p-2 sm:p-3 rounded-xl mr-4 ${iconColor.replace('text-', 'bg-').replace('-600', '-100')}`}>
                      <Icon size={20} className={`sm:size-7 ${iconColor}`} />
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-base sm:text-lg">{title}</h3>
                      <p className="body-sm sm:body-md opacity-80 mt-1">{description}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {isGenerating && (
              <div className="flex-center mt-6 sm:mt-8">
                <div className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-3 sm:mr-4" />
                <span className="text-blue-600 font-bold text-base sm:text-lg">Creating personalized activity...</span>
              </div>
            )}
          </motion.div>

          {/* Recent Activities */}
          {completedActivities.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="modern-card"
            >
              <h3 className="font-bold text-gray-800 text-lg sm:text-xl mb-4 sm:mb-6">Recent Activities</h3>
              <div className="space-y-3 sm:space-y-4">
                {completedActivities.slice(0, 3).map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                    <div className="flex-start">
                      <div className="p-2 bg-green-100 rounded-full mr-3">
                        <CheckCircle size={20} className="text-green-600" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 text-sm sm:text-base">{activity.title}</p>
                        <p className="body-sm text-gray-500">{activity.duration} minutes</p>
                      </div>
                    </div>
                    <div className="body-sm text-gray-500">
                      {new Date(activity.id).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </>
      ) : (
        /* Selected Activity */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="modern-card"
        >
          <div className="flex-between mb-4 sm:mb-6">
            <h2 className="heading-sm sm:heading-md">{selectedActivity.title}</h2>
            <button
              onClick={() => setSelectedActivity(null)}
              className="btn-icon p-2 sm:p-3"
            >
              <div className="p-2 bg-gray-100 rounded-full">
                <RotateCcw size={20} className="text-gray-600 sm:size-6" />
              </div>
            </button>
          </div>

          <p className="body-md sm:body-lg mb-6 sm:mb-8">{selectedActivity.description}</p>

          {/* Timer */}
          {isActive && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center mb-6 sm:mb-8"
            >
              <div className="text-4xl sm:text-5xl font-bold text-blue-600 mb-3 sm:mb-4">
                {formatTime(timeLeft)}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 sm:h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 sm:h-3 rounded-full transition-all duration-1000"
                  style={{
                    width: `${((selectedActivity.duration * 60 - timeLeft) / (selectedActivity.duration * 60)) * 100}%`
                  }}
                />
              </div>
            </motion.div>
          )}

          {/* Steps */}
          <div className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
            <div className="flex-start mb-4 sm:mb-5">
              <div className="p-2 bg-gray-100 rounded-full mr-2 sm:mr-3">
                <Clock size={16} className="text-gray-500 sm:size-5" />
              </div>
              <span className="body-sm text-gray-600">{selectedActivity.duration} minutes</span>
            </div>
            
            {selectedActivity.steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 sm:p-5 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 ${
                  index === currentStep && isActive
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : index < currentStep || (!isActive && index === 0)
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex-start">
                  <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex-center text-xs sm:text-sm font-bold mr-3 sm:mr-4 ${
                    index === currentStep && isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                      : index < currentStep || (!isActive && index === 0)
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <p className="text-gray-800 body-sm sm:body-md leading-relaxed">{step}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 sm:space-x-4">
            {!isActive ? (
              <motion.button
                onClick={startActivity}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 sm:py-4 rounded-xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 ease-in-out shadow-lg flex-center"
                whileTap={{ scale: 0.98 }}
              >
                <Play size={20} className="mr-2 sm:mr-3 sm:size-6" />
                Start Activity
              </motion.button>
            ) : (
              <>
                <motion.button
                  onClick={() => {
                    if (currentStep < selectedActivity.steps.length - 1) {
                      setCurrentStep(currentStep + 1);
                    }
                  }}
                  disabled={currentStep >= selectedActivity.steps.length - 1}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 sm:py-4 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300 ease-in-out disabled:opacity-50 shadow-md"
                  whileTap={{ scale: 0.98 }}
                >
                  Next Step
                </motion.button>
                <motion.button
                  onClick={completeActivity}
                  className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 sm:py-4 rounded-xl font-bold hover:from-green-700 hover:to-teal-700 transition-all duration-300 ease-in-out shadow-lg flex-center"
                  whileTap={{ scale: 0.98 }}
                >
                  <CheckCircle size={20} className="mr-2 sm:mr-3 sm:size-6" />
                  Complete
                </motion.button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default WellnessActivities;