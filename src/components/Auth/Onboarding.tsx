import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, Users } from 'lucide-react';
import { User } from '../../types';
import { avatars } from '../../data/resources';
import { storageService } from '../../services/storageService';
import { v4 as uuidv4 } from 'uuid';

interface OnboardingProps {
  onComplete: (user: User) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [nickname, setNickname] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]);

  const steps = [
    {
      title: 'Welcome to WellMind',
      subtitle: 'Your safe space for mental wellness',
      content: (
        <div className="text-center space-y-5 sm:space-y-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl flex-center shadow-lg mx-auto">
            <Heart size={32} className="text-white sm:size-10" />
          </div>
          <div className="space-y-3 sm:space-y-4">
            <p className="text-gray-600 body-md sm:body-lg leading-relaxed">
              We're here to support your mental health journey with AI-powered guidance, 
              mood tracking, and wellness activities.
            </p>
          </div>
        </div>
      )
    },
    {
      title: 'Your Privacy Matters',
      subtitle: 'Anonymous and completely confidential',
      content: (
        <div className="text-center space-y-5 sm:space-y-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl sm:rounded-2xl flex-center shadow-lg mx-auto">
            <Shield size={32} className="text-white sm:size-10" />
          </div>
          <div className="space-y-3 sm:space-y-4">
            <div className="bg-green-50 p-4 sm:p-5 rounded-xl sm:rounded-2xl text-left shadow-sm border border-green-100">
              <h4 className="font-semibold text-green-800 mb-2 sm:mb-3">What we protect:</h4>
              <ul className="text-green-700 body-sm sm:body-md space-y-1.5 sm:space-y-2">
                <li className="flex items-start">
                  <span className="text-green-500 mr-1.5 sm:mr-2">✓</span>
                  <span>No real names required</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-1.5 sm:mr-2">✓</span>
                  <span>All conversations are private</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-1.5 sm:mr-2">✓</span>
                  <span>Data stored locally on your device</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-1.5 sm:mr-2">✓</span>
                  <span>No sharing with third parties</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Create Your Identity',
      subtitle: 'Choose a nickname and avatar',
      content: (
        <div className="space-y-6 sm:space-y-8">
          <div className="text-center">
            <div className="text-4xl sm:text-5xl mb-5 sm:mb-6">{selectedAvatar}</div>
            <div className="grid grid-cols-5 gap-2 sm:gap-3 max-w-[280px] sm:max-w-xs mx-auto">
              {avatars.map((avatar) => (
                <motion.button
                  key={avatar}
                  onClick={() => setSelectedAvatar(avatar)}
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl text-xl sm:text-2xl flex-center transition-all duration-300 ease-in-out shadow-md hover:shadow-lg ${
                    selectedAvatar === avatar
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
            <label className="form-label body-sm sm:body-md">
              Choose a nickname
            </label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="e.g., StarGazer, MindfulSoul"
              className="modern-input py-3 sm:py-4"
              maxLength={20}
            />
            <p className="body-xs text-gray-500 mt-2">
              This is how you'll be identified in the app
            </p>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    const user: User = {
      id: uuidv4(),
      nickname: nickname || `Anonymous${Math.floor(Math.random() * 1000)}`,
      avatar: selectedAvatar,
      createdAt: new Date(),
      lastActive: new Date()
    };
    
    storageService.saveUser(user);
    onComplete(user);
  };

  const canProceed = step < 2 || (step === 2 && nickname.trim().length > 0);

  return (
    <div className="gradient-bg flex-center p-3 sm:p-4 min-h-screen">
      <motion.div
        className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-md w-full shadow-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-6 sm:mb-8">
          <div className="flex-center mb-5 sm:mb-6">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full mx-1 sm:mx-2 transition-all duration-300 ease-in-out ${
                  index <= step ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <h2 className="heading-md sm:heading-lg text-center mb-1.5 sm:mb-2">
            {steps[step].title}
          </h2>
          <p className="text-gray-600 text-center body-sm sm:body-md">
            {steps[step].subtitle}
          </p>
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="mb-8 sm:mb-10"
        >
          {steps[step].content}
        </motion.div>

        <div className="flex-between">
          {step > 0 && (
            <motion.button
              onClick={() => setStep(step - 1)}
              className="px-5 py-2.5 sm:px-6 sm:py-3 text-gray-600 hover:text-gray-800 transition-colors rounded-lg sm:rounded-xl hover:bg-gray-100 text-sm sm:text-base"
              whileTap={{ scale: 0.95 }}
            >
              Back
            </motion.button>
          )}
          
          <motion.button
            onClick={handleNext}
            disabled={!canProceed}
            className={`ml-auto px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base ${
              canProceed
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            whileTap={canProceed ? { scale: 0.95 } : {}}
          >
            {step === steps.length - 1 ? 'Get Started' : 'Next'}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Onboarding;