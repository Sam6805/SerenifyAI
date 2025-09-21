import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MessageCircle, Heart, Activity, BookOpen, User, HomeIcon, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNavigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: HomeIcon, label: 'Home', path: '/' },
    { icon: Info, label: 'About', path: '/about' },
    { icon: MessageCircle, label: 'Chat', path: '/chat' },
    { icon: Heart, label: 'Mood', path: '/mood' },
    { icon: Activity, label: 'Activities', path: '/activities' },
    { icon: BookOpen, label: 'Resources', path: '/resources' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  // Hide bottom navigation on home page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-around items-center 
                    bg-pink-200 bg-opacity-70 backdrop-blur-sm border-t border-pink-300 
                    px-4 py-3 md:hidden z-50">
      <div className="flex justify-around items-center w-full h-full max-w-4xl mx-auto">
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path;

          return (
            <motion.button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center justify-center flex-1 transition-all duration-300 ease-in-out rounded-xl
                ${isActive ? 'bg-white bg-opacity-80 text-gray-800 font-semibold shadow-inner' : 'text-gray-600 hover:bg-white hover:bg-opacity-50'}`}
              whileTap={{ scale: 0.95 }}
            >
              {/* Icon */}
              <Icon
                size={20} 
                className="sm:w-6 sm:h-6"
              />

              {/* Label */}
              <span className="text-[10px] sm:text-xs font-medium mt-1">
                {label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;