import React from 'react';
import { ArrowLeft, Settings, MessageCircle, Heart, Activity, BookOpen, User, HomeIcon, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  showSettings?: boolean;
  onSettings?: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  title, 
  showBack = false, 
  onBack,
  showSettings = false, 
  onSettings 
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const navItems = [
    { icon: HomeIcon, label: 'Home', path: '/' },
    { icon: Info, label: 'About', path: '/about' },
    { icon: MessageCircle, label: 'Chat', path: '/chat' },
    { icon: Heart, label: 'Mood', path: '/mood' },
    { icon: Activity, label: 'Activities', path: '/activities' },
    { icon: BookOpen, label: 'Resources', path: '/resources' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  // Only show header on non-home pages
  if (isHomePage) {
    return null;
  }

  return (
    <motion.header 
      className="bg-pink-200 bg-opacity-70 backdrop-blur-sm px-6 py-4 flex items-center justify-between shadow-sm"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center">
        {showBack && !isHomePage && (
          <motion.button
            onClick={onBack || (() => navigate(-1))}
            className="btn-icon-primary p-2 sm:p-3 rounded-lg sm:rounded-xl mr-2"
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={20} className="text-gray-600 sm:size-6" />
          </motion.button>
        )}
        <h1 className="text-xl font-bold text-gray-700">{title}</h1>
      </div>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-1">
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path;
          return (
            <motion.button
              key={path}
              onClick={() => navigate(path)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300
                ${isActive 
                  ? 'bg-white bg-opacity-80 text-gray-800 font-semibold shadow-inner' 
                  : 'text-gray-600 hover:bg-white hover:bg-opacity-50'}`}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={18} />
              <span className="font-medium">{label}</span>
            </motion.button>
          );
        })}
      </div>
      
      {showSettings && (
        <motion.button
          onClick={onSettings}
          className="btn-icon-primary p-2 sm:p-3 rounded-lg sm:rounded-xl"
          whileTap={{ scale: 0.95 }}
        >
          <Settings size={20} className="text-gray-600 sm:size-6" />
        </motion.button>
      )}
    </motion.header>
  );
};

export default Header;