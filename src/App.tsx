import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from './types';
import { storageService } from './services/storageService';

// Components
import Onboarding from './components/Auth/Onboarding';
import Header from './components/Layout/Header';
import BottomNavigation from './components/Layout/BottomNavigation';
import ChatInterface from './components/Chat/ChatInterface';
import MoodTracker from './components/Mood/MoodTracker';
import WellnessActivities from './components/Activities/WellnessActivities';
import ResourceLibrary from './components/Resources/ResourceLibrary';
import UserProfile from './components/Profile/UserProfile';
import Home from './components/Home/Home';
import About from './components/About/About';

const AppContent: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = storageService.getUser();
    if (savedUser) {
      setUser(savedUser);
      storageService.updateLastActive();
    }
    setIsLoading(false);
  }, []);

  const handleUserComplete = (newUser: User) => {
    setUser(newUser);
    // Navigate to home page after onboarding
    navigate('/');
  };

  const handleUserUpdate = (updatedUser: User) => {
    setUser(updatedUser);
  };

  if (isLoading) {
    return (
      <div className="gradient-bg flex-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-pink-300 rounded-full mx-auto mb-4 flex-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-2 border-white border-t-transparent rounded-full"
            />
          </div>
          <p className="body-md font-medium">Loading WellMind...</p>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return <Onboarding onComplete={handleUserComplete} />;
  }

  const getPageTitle = (pathname: string) => {
    switch (pathname) {
      case '/': return 'WellMind';
      case '/about': return 'About Us';
      case '/chat': return 'WellMind Assistant';
      case '/mood': return 'Mood Tracker';
      case '/activities': return 'Wellness Activities';
      case '/resources': return 'Resource Library';
      case '/profile': return 'Your Profile';
      default: return 'WellMind';
    }
  };

  return (
    <>
      <Routes>
        <Route 
          path="/" 
          element={<Home />} 
        />
        <Route 
          path="/about" 
          element={
            <PageLayout title="About Us">
              <About />
            </PageLayout>
          } 
        />
        <Route 
          path="/chat" 
          element={
            <PageLayout title="WellMind Assistant">
              <ChatInterface />
            </PageLayout>
          } 
        />
        <Route 
          path="/mood" 
          element={
            <PageLayout title="Mood Tracker">
              <MoodTracker />
            </PageLayout>
          } 
        />
        <Route 
          path="/activities" 
          element={
            <PageLayout title="Wellness Activities">
              <WellnessActivities />
            </PageLayout>
          } 
        />
        <Route 
          path="/resources" 
          element={
            <PageLayout title="Resource Library">
              <ResourceLibrary />
            </PageLayout>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <PageLayout title="Your Profile">
              <UserProfile user={user} onUserUpdate={handleUserUpdate} />
            </PageLayout>
          } 
        />
      </Routes>
      <BottomNavigation />
    </>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="page-container">
        <AppContent />
      </div>
    </Router>
  );
};

interface PageLayoutProps {
  title: string;
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ title, children }) => {
  return (
    <div className="flex flex-col h-screen">
      <Header title={title} />
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="page-content"
      >
        {children}
      </motion.main>
    </div>
  );
};

export default App;