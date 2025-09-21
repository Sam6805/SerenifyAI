import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Calendar, 
  TrendingUp, 
  Award, 
  Settings, 
  Shield,
  Trash2,
  LogOut,
  Edit2
} from 'lucide-react';
import { User as UserType, MoodEntry } from '../../types';
import { storageService } from '../../services/storageService';
import { avatars } from '../../data/resources';

interface UserProfileProps {
  user: UserType;
  onUserUpdate: (user: UserType) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onUserUpdate }) => {
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [completedActivities, setCompletedActivities] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showPrivacyInfo, setShowPrivacyInfo] = useState(false);
  const [showClearDataConfirm, setShowClearDataConfirm] = useState(false);
  const [editNickname, setEditNickname] = useState(user.nickname);
  const [editAvatar, setEditAvatar] = useState(user.avatar);

  useEffect(() => {
    const entries = storageService.getMoodEntries();
    const activities = storageService.getCompletedActivities();
    const currentStreak = storageService.getActivityStreak();
    
    setMoodEntries(entries);
    setCompletedActivities(activities.length);
    setStreak(currentStreak);
  }, []);

  const calculateStats = () => {
    const last7Days = moodEntries.slice(-7);
    const averageMood = last7Days.length > 0 
      ? last7Days.reduce((sum, entry) => sum + entry.mood, 0) / last7Days.length 
      : 0;
    
    const daysActive = new Set(moodEntries.map(entry => 
      entry.timestamp.toDateString()
    )).size;

    return { averageMood, daysActive };
  };

  const { averageMood, daysActive } = calculateStats();

  const handleUpdateProfile = () => {
    const updatedUser = {
      ...user,
      nickname: editNickname || `Anonymous${Math.floor(Math.random() * 1000)}`,
      avatar: editAvatar
    };
    
    storageService.saveUser(updatedUser);
    onUserUpdate(updatedUser);
    setShowEditProfile(false);
  };

  const handleClearAllData = () => {
    storageService.clearAllData();
    window.location.reload();
  };

  const getMoodEmoji = (mood: number) => {
    const emojis = ['😢', '😔', '😐', '😊', '😄'];
    return emojis[mood - 1] || '😐';
  };

  const achievements = [
    {
      id: 'first_mood',
      title: 'First Check-in',
      description: 'Recorded your first mood',
      earned: moodEntries.length > 0,
      icon: '🌱'
    },
    {
      id: 'week_streak',
      title: 'Weekly Warrior',
      description: '7 days of mood tracking',
      earned: daysActive >= 7,
      icon: '🏆'
    },
    {
      id: 'activity_master',
      title: 'Activity Master',
      description: 'Completed 10 wellness activities',
      earned: completedActivities >= 10,
      icon: '⭐'
    },
    {
      id: 'consistency',
      title: 'Consistent Tracker',
      description: '30 days of regular check-ins',
      earned: daysActive >= 30,
      icon: '💎'
    }
  ];

  const earnedAchievements = achievements.filter(a => a.earned);

  return (
    <div className="p-4 sm:p-6 space-y-6 sm:space-y-8 pb-20 sm:pb-24">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-blue-100 shadow-lg"
      >
        <div className="flex-between mb-5 sm:mb-6">
          <div className="flex-start">
            <div className="text-4xl sm:text-5xl mr-4 sm:mr-6">{user.avatar}</div>
            <div>
              <h2 className="heading-md sm:heading-lg">{user.nickname}</h2>
              <p className="body-sm sm:body-md text-gray-600 mt-1">
                Joined {user.createdAt.toLocaleDateString('en-IN')}
              </p>
            </div>
          </div>
          <motion.button
            onClick={() => setShowEditProfile(true)}
            className="btn-icon-primary p-2 sm:p-3 rounded-lg sm:rounded-xl"
            whileTap={{ scale: 0.95 }}
          >
            <Edit2 size={20} className="sm:size-6" />
          </motion.button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mt-6 sm:mt-8">
          <div className="text-center p-4 sm:p-5 bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1.5 sm:mb-2">{daysActive}</div>
            <div className="body-sm sm:body-md text-gray-600">Days Active</div>
          </div>
          <div className="text-center p-4 sm:p-5 bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100">
            <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1.5 sm:mb-2">{streak}</div>
            <div className="body-sm sm:body-md text-gray-600">Day Streak</div>
          </div>
          <div className="text-center p-4 sm:p-5 bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100">
            <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2">
              {averageMood > 0 ? getMoodEmoji(Math.round(averageMood)) : '😐'}
            </div>
            <div className="body-sm sm:body-md text-gray-600">Avg Mood</div>
          </div>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="modern-card"
      >
        <div className="flex-start mb-5 sm:mb-6">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-xl sm:rounded-2xl flex-center mr-3 sm:mr-4">
            <Award size={20} className="text-yellow-600 sm:size-6" />
          </div>
          <div>
            <h3 className="heading-sm sm:heading-md text-gray-800">Achievements</h3>
            <p className="text-gray-600 body-sm sm:body-md">Celebrate your wellness journey</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 sm:p-5 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 ease-in-out ${
                achievement.earned
                  ? 'border-yellow-300 bg-yellow-50 shadow-sm'
                  : 'border-gray-200 bg-gray-50 opacity-70'
              }`}
            >
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{achievement.icon}</div>
              <div className="body-md sm:body-lg font-semibold text-gray-800 mb-1.5 sm:mb-2">
                {achievement.title}
              </div>
              <div className="body-sm text-gray-600">
                {achievement.description}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 sm:mt-6 p-4 sm:p-5 bg-yellow-50 rounded-xl sm:rounded-2xl border border-yellow-200">
          <p className="body-sm sm:body-md text-yellow-800 text-center">
            🏆 {earnedAchievements.length}/{achievements.length} achievements unlocked
          </p>
        </div>
      </motion.div>

      {/* Mood Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="modern-card"
      >
        <div className="flex-start mb-5 sm:mb-6">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl sm:rounded-2xl flex-center mr-3 sm:mr-4">
            <TrendingUp size={20} className="text-blue-600 sm:size-6" />
          </div>
          <div>
            <h3 className="heading-sm sm:heading-md text-gray-800">Wellness Journey</h3>
            <p className="text-gray-600 body-sm sm:body-md">Your progress over time</p>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <div className="flex-between p-4 sm:p-5 bg-blue-50 rounded-xl sm:rounded-2xl">
            <div>
              <span className="body-md sm:body-lg font-medium text-blue-800">Total Mood Entries</span>
              <p className="text-blue-600 mt-1 body-xs sm:body-sm">Track your emotional patterns</p>
            </div>
            <span className="text-2xl sm:text-3xl font-bold text-blue-600">{moodEntries.length}</span>
          </div>
          
          <div className="flex-between p-4 sm:p-5 bg-green-50 rounded-xl sm:rounded-2xl">
            <div>
              <span className="body-md sm:body-lg font-medium text-green-800">Activities Completed</span>
              <p className="text-green-600 mt-1 body-xs sm:body-sm">Wellness practices you've tried</p>
            </div>
            <span className="text-2xl sm:text-3xl font-bold text-green-600">{completedActivities}</span>
          </div>

          {averageMood > 0 && (
            <div className="flex-between p-4 sm:p-5 bg-purple-50 rounded-xl sm:rounded-2xl">
              <div>
                <span className="body-md sm:body-lg font-medium text-purple-800">7-Day Average Mood</span>
                <p className="text-purple-600 mt-1 body-xs sm:body-sm">Recent emotional trend</p>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-purple-600">{averageMood.toFixed(1)}/5</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="modern-card"
      >
        <div className="flex-start mb-5 sm:mb-6">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-xl sm:rounded-2xl flex-center mr-3 sm:mr-4">
            <Settings size={20} className="text-gray-600 sm:size-6" />
          </div>
          <div>
            <h3 className="heading-sm sm:heading-md text-gray-800">Settings & Privacy</h3>
            <p className="text-gray-600 body-sm sm:body-md">Manage your account and data</p>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <motion.button
            onClick={() => setShowPrivacyInfo(true)}
            className="w-full flex-between p-4 sm:p-5 hover:bg-gray-50 rounded-xl sm:rounded-2xl transition-colors text-left shadow-sm border border-gray-100"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className="flex-start">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg sm:rounded-xl flex-center mr-3 sm:mr-4">
                <Shield size={16} className="text-blue-600 sm:size-5" />
              </div>
              <div>
                <span className="body-md sm:body-lg font-medium text-gray-800">Privacy & Data</span>
                <p className="text-gray-600 body-xs sm:body-sm mt-1">How your information is protected</p>
              </div>
            </div>
            <span className="text-gray-400">→</span>
          </motion.button>

          <motion.button
            onClick={() => setShowClearDataConfirm(true)}
            className="w-full flex-between p-4 sm:p-5 hover:bg-red-50 rounded-xl sm:rounded-2xl transition-colors text-left shadow-sm border border-gray-100"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className="flex-start">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-lg sm:rounded-xl flex-center mr-3 sm:mr-4">
                <Trash2 size={16} className="text-red-600 sm:size-5" />
              </div>
              <div>
                <span className="body-md sm:body-lg font-medium text-red-600">Clear All Data</span>
                <p className="text-red-600 body-xs sm:body-sm mt-1">Permanently delete your information</p>
              </div>
            </div>
            <span className="text-gray-400">→</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex-center p-3 sm:p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-md w-full shadow-2xl"
          >
            <h3 className="heading-sm sm:heading-md text-gray-800 mb-5 sm:mb-6">Edit Profile</h3>
            
            <div className="space-y-5 sm:space-y-6">
              <div>
                <label className="form-label body-sm sm:body-md">Avatar</label>
                <div className="grid grid-cols-5 gap-2 sm:gap-3 mt-3">
                  {avatars.slice(0, 10).map((avatar) => (
                    <motion.button
                      key={avatar}
                      onClick={() => setEditAvatar(avatar)}
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl text-xl sm:text-2xl flex-center transition-all duration-300 ease-in-out shadow-md hover:shadow-lg ${
                        editAvatar === avatar
                          ? 'bg-blue-100 ring-2 sm:ring-4 ring-blue-300 scale-110'
                          : 'hover:bg-gray-100'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {avatar}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label className="form-label body-sm sm:body-md">Nickname</label>
                <input
                  type="text"
                  value={editNickname}
                  onChange={(e) => setEditNickname(e.target.value)}
                  className="modern-input"
                  maxLength={20}
                />
              </div>
            </div>

            <div className="flex space-x-3 sm:space-x-4 mt-6 sm:mt-8">
              <motion.button
                onClick={() => setShowEditProfile(false)}
                className="flex-1 py-3 sm:py-4 text-gray-600 hover:text-gray-800 transition-colors rounded-lg sm:rounded-xl hover:bg-gray-100 font-medium text-sm sm:text-base"
                whileTap={{ scale: 0.95 }}
              >
                Cancel
              </motion.button>
              <motion.button
                onClick={handleUpdateProfile}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base"
                whileTap={{ scale: 0.95 }}
              >
                Save Changes
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Privacy Info Modal */}
      {showPrivacyInfo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex-center p-3 sm:p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-md w-full max-h-[80vh] overflow-y-auto shadow-2xl"
          >
            <h3 className="heading-sm sm:heading-md text-gray-800 mb-5 sm:mb-6">Privacy & Data Protection</h3>
            
            <div className="space-y-5 sm:space-y-6 body-sm sm:body-md text-gray-600">
              <div className="bg-green-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-green-100">
                <h4 className="font-semibold text-green-800 mb-3 sm:mb-4">What we protect:</h4>
                <ul className="space-y-2.5 sm:space-y-3 text-green-700">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2 sm:mr-3">✓</span>
                    <span>No personal information required</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2 sm:mr-3">✓</span>
                    <span>All data stored locally on your device</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2 sm:mr-3">✓</span>
                    <span>No sharing with third parties</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2 sm:mr-3">✓</span>
                    <span>Anonymous usage only</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2 sm:mr-3">✓</span>
                    <span>You control your data completely</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-blue-100">
                <h4 className="font-semibold text-blue-800 mb-3 sm:mb-4">Data stored locally:</h4>
                <ul className="space-y-2.5 sm:space-y-3 text-blue-700">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2 sm:mr-3">•</span>
                    <span>Your chosen nickname and avatar</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2 sm:mr-3">•</span>
                    <span>Mood entries and notes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2 sm:mr-3">•</span>
                    <span>Chat conversation history</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2 sm:mr-3">•</span>
                    <span>Completed wellness activities</span>
                  </li>
                </ul>
              </div>

              <p className="body-sm sm:body-md leading-relaxed">
                Your mental health data is extremely sensitive. That's why WellMind 
                stores everything locally on your device and never sends personal 
                information to external servers.
              </p>
            </div>

            <motion.button
              onClick={() => setShowPrivacyInfo(false)}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 ease-in-out shadow-md hover:shadow-lg mt-6 sm:mt-8 text-sm sm:text-base"
              whileTap={{ scale: 0.95 }}
            >
              Got it
            </motion.button>
          </motion.div>
        </div>
      )}

      {/* Clear Data Confirmation */}
      {showClearDataConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex-center p-3 sm:p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-md w-full shadow-2xl"
          >
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-100 rounded-xl sm:rounded-2xl mx-auto mb-5 sm:mb-6 flex-center">
                <Trash2 size={24} className="text-red-600 sm:size-8" />
              </div>
              <h3 className="heading-sm sm:heading-md text-gray-800 mb-2 sm:mb-3">Clear All Data?</h3>
              <p className="text-gray-600 body-md sm:body-lg leading-relaxed mb-6 sm:mb-8">
                This will permanently delete all your mood entries, chat history, 
                and wellness activities. This action cannot be undone.
              </p>
            </div>

            <div className="flex space-x-3 sm:space-x-4">
              <motion.button
                onClick={() => setShowClearDataConfirm(false)}
                className="flex-1 py-3 sm:py-4 text-gray-600 hover:text-gray-800 transition-colors rounded-lg sm:rounded-xl hover:bg-gray-100 font-medium text-sm sm:text-base"
                whileTap={{ scale: 0.95 }}
              >
                Cancel
              </motion.button>
              <motion.button
                onClick={handleClearAllData}
                className="flex-1 bg-red-600 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-md hover:shadow-lg text-sm sm:text-base"
                whileTap={{ scale: 0.95 }}
              >
                Clear Data
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;