import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MessageCircle, Heart, Activity, BookOpen, Sprout, User, Star, 
  CheckCircle, ArrowRight, Quote, Users, Award, Shield, Clock,
  Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin,
  Play, TrendingUp, Calendar, Target
} from 'lucide-react';
import { storageService } from '../../services/storageService';
import { User as UserType } from '../../types';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserType | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Fetch user data
  useEffect(() => {
    const savedUser = storageService.getUser();
    setUser(savedUser);
  }, []);

  // Navigation handler
  const handleNavigation = (path: string) => {
    console.log(`Navigating to: ${path}`);
    // In a real app, you would use your routing solution here
    // For demo purposes, we'll just log the navigation
    alert(`Would navigate to: ${path}`);
  };

  const features = [
    { 
      icon: MessageCircle, 
      title: 'AI Chat Support', 
      description: 'Talk to our empathetic AI counselor anytime you need support', 
      path: '/chat',
      stats: '24/7 Available'
    },
    { 
      icon: Heart, 
      title: 'Mood Tracker', 
      description: 'Track your emotions and get personalized insights', 
      path: '/mood',
      stats: '90% Accuracy'
    },
    { 
      icon: Activity, 
      title: 'Wellness Activities', 
      description: 'Guided exercises to help you feel more centered and calm', 
      path: '/activities',
      stats: '50+ Exercises'
    },
    { 
      icon: BookOpen, 
      title: 'Resource Library', 
      description: 'Access curated mental health resources and articles', 
      path: '/resources',
      stats: '500+ Articles'
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Teacher",
      avatar: "👩‍🏫",
      text: "This platform has been a game-changer for my mental health journey. The AI support is incredibly understanding and available whenever I need it.",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Software Engineer",
      avatar: "👨‍💻",
      text: "The mood tracking feature helped me identify patterns I never noticed before. It's like having a personal therapist in my pocket.",
      rating: 5
    },
    {
      name: "Emma Rodriguez",
      role: "Student",
      avatar: "👩‍🎓",
      text: "The wellness activities are perfect for managing stress during exam periods. Simple yet effective techniques that actually work.",
      rating: 5
    }
  ];

  const stats = [
    { number: "50+", label: "Happy Users", icon: Users },
    { number: "95%", label: "Success Rate", icon: TrendingUp },
    { number: "24/7", label: "Support Available", icon: Clock },
    { number: "100%", label: "Privacy Protected", icon: Shield }
  ];

  const benefits = [
    "Personalized mental health support",
    "Evidence-based wellness techniques",
    "Complete privacy and confidentiality",
    "Progress tracking and insights",
    "Professional-grade resources",
    "Community support network"
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-blue-50 to-blue-100 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-blue-200 rounded-full opacity-60"></div>
      <div className="absolute top-40 right-40 w-20 h-20 bg-blue-300 rounded-full opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-pink-200 rounded-full opacity-50"></div>
      <div className="absolute bottom-40 right-20 w-24 h-24 bg-pink-300 rounded-full opacity-30"></div>
      
      {/* Decorative leaf elements */}
      <div className="absolute top-32 left-20 text-white text-4xl opacity-40 transform rotate-45">🌿</div>
      <div className="absolute bottom-32 right-32 text-white text-3xl opacity-40 transform -rotate-12">🌿</div>
      <div className="absolute top-60 right-60 text-white text-2xl opacity-30 transform rotate-90">🌿</div>

      {/* Navigation */}
      <nav className="bg-pink-200 bg-opacity-70 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-700 flex items-center">
              <Sprout className="mr-2 text-green-600" size={28} />
              Serenify AI
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button 
                onClick={() => navigate('/')} 
                className="text-gray-600 hover:text-gray-800 font-medium flex items-center transition-colors"
              >
                <Sprout size={18} className="mr-1" />
                Home
              </button>
              <button 
                onClick={() => navigate('/about')} 
                className="text-gray-600 hover:text-gray-800 font-medium flex items-center transition-colors"
              >
                <BookOpen size={18} className="mr-1" />
                About
              </button>
              <button 
                onClick={() => navigate('/chat')} 
                className="text-gray-600 hover:text-gray-800 font-medium flex items-center transition-colors"
              >
                <MessageCircle size={18} className="mr-1" />
                BestieChat
              </button>
              <button 
                onClick={() => navigate('/mood')} 
                className="text-gray-600 hover:text-gray-800 font-medium flex items-center transition-colors"
              >
                <Heart size={18} className="mr-1" />
                Mood Tracker
              </button>
              <button 
                onClick={() => navigate('/activities')} 
                className="text-gray-600 hover:text-gray-800 font-medium flex items-center transition-colors"
              >
                <Activity size={18} className="mr-1" />
                Wellness Activities
              </button>
              <button 
                onClick={() => navigate('/resources')} 
                className="text-gray-600 hover:text-gray-800 font-medium flex items-center transition-colors"
              >
                <BookOpen size={18} className="mr-1" />
                Resource Library
              </button>
              {user ? (
                <button 
                  onClick={() => navigate('/profile')} 
                  className="flex items-center space-x-2 bg-white bg-opacity-50 hover:bg-opacity-70 px-4 py-2 rounded-full text-gray-700 transition-all"
                >
                  <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-lg">
                    {user.avatar}
                  </span>
                  <span className="font-medium">{user.nickname}</span>
                </button>
              ) : (
                <button 
                  onClick={() => navigate('/profile')} 
                  className="flex items-center space-x-2 bg-white bg-opacity-50 hover:bg-opacity-70 px-4 py-2 rounded-full text-gray-700 transition-all"
                >
                  <User size={18} />
                  <span className="font-medium">Get Started</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-6 z-10 relative">
            <div className="inline-flex items-center bg-white bg-opacity-60 px-4 py-2 rounded-full text-sm font-medium text-gray-700 mb-4">
              <Award className="w-4 h-4 mr-2 text-yellow-500" />
              Trusted by Doctors
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-gray-800 leading-none">
              Mental Health
            </h1>
            <p className="text-xl text-gray-600 font-semibold tracking-wider uppercase">
              Is Important. Take Care
            </p>
            <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
              Transform your mental wellness journey with AI-powered support, personalized tracking, and evidence-based activities designed to help you thrive.
            </p>
            <div className="flex space-x-4 pt-4">
              <button 
                onClick={() => navigate('/chat')}
                className="bg-pink-300 hover:bg-pink-400 text-gray-800 font-semibold px-8 py-4 rounded-full transition-all hover:shadow-lg hover:-translate-y-1 flex items-center"
              >
                Start Free Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button 
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white bg-opacity-70 hover:bg-opacity-90 text-gray-800 font-semibold px-8 py-4 rounded-full transition-all hover:shadow-lg hover:-translate-y-1 flex items-center"
              >
                <Play className="mr-2 w-5 h-5" />
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center items-center">
            <div className="relative">
              <div className="w-96 h-80 bg-gradient-to-br from-orange-200 to-orange-300 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 relative">
                  <div className="absolute top-8 left-8 w-20 h-32 bg-white bg-opacity-30 rounded-lg"></div>
                  <div className="absolute top-8 right-8 w-16 h-32 bg-white bg-opacity-20 rounded-lg"></div>
                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-orange-300 to-transparent"></div>
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-48 h-20 bg-orange-400 rounded-lg opacity-60"></div>
                  
                  <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
                    <div className="relative">
                      <div className="w-8 h-8 bg-gray-600 rounded-full mb-2 mx-auto"></div>
                      <div className="w-12 h-16 bg-gray-600 rounded-t-full"></div>
                      <div className="absolute -left-2 top-8 w-6 h-8 bg-gray-600 rounded-full transform -rotate-12"></div>
                      <div className="absolute -right-2 top-8 w-6 h-8 bg-gray-600 rounded-full transform rotate-12"></div>
                    </div>
                    
                    <div className="absolute -right-8 top-2">
                      <div className="w-6 h-6 bg-gray-600 rounded-full mb-1 mx-auto"></div>
                      <div className="w-8 h-12 bg-gray-600 rounded-t-full"></div>
                    </div>
                  </div>
                  
                  <div className="absolute top-4 left-4 text-white text-2xl opacity-40">🌿</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white bg-opacity-60 backdrop-blur-sm py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-white" size={28} />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Comprehensive Wellness Platform</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need for your mental health journey in one integrated platform
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              onClick={() => navigate(feature.path)}
              className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-blue-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{feature.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-pink-600 bg-pink-100 px-3 py-1 rounded-full">
                  {feature.stats}
                </span>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-pink-500 transition-colors" />
              </div>
            </div>
          ))}
        </div>

        {/* Profile Card */}
        <div className="flex justify-center">
          <div 
            onClick={() => navigate('/profile')}
            className="bg-gradient-to-r from-purple-400 to-indigo-400 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-2 text-white max-w-md"
          >
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {user ? (
                <span className="text-3xl">{user.avatar}</span>
              ) : (
                <User className="text-white" size={28} />
              )}
            </div>
            <h3 className="text-2xl font-bold mb-3">
              {user ? `Welcome back, ${user.nickname}!` : 'Start Your Journey'}
            </h3>
            <p className="text-purple-100 mb-6 leading-relaxed">
              {user ? 'Continue your wellness journey and track your progress' : 'Create your personalized profile and begin your path to better mental health'}
            </p>
            <button className="bg-white text-purple-600 font-semibold px-6 py-3 rounded-full hover:bg-opacity-90 transition-all flex items-center">
              {user ? 'View Dashboard' : 'Get Started Free'}
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Why Choose Our Platform?</h2>
              <p className="text-lg text-gray-600 mb-8">
                We combine cutting-edge technology with proven therapeutic approaches to deliver personalized mental health support.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => handleNavigation('/about')}
                className="mt-8 bg-gradient-to-r from-pink-400 to-blue-400 text-white font-semibold px-8 py-4 rounded-full hover:shadow-lg transition-all flex items-center"
              >
                Learn More About Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-2xl">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Your Wellness, Our Priority</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Join thousands of users who have transformed their mental health journey with our comprehensive, science-backed approach to wellness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">What Our Users Say</h2>
          <div className="relative">
            <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
              <Quote className="w-12 h-12 text-pink-400 mb-6" />
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                "{testimonials[currentTestimonial].text}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-3xl mr-4">{testimonials[currentTestimonial].avatar}</span>
                  <div>
                    <div className="font-bold text-gray-800">{testimonials[currentTestimonial].name}</div>
                    <div className="text-gray-600">{testimonials[currentTestimonial].role}</div>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
            
            {/* Testimonial indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentTestimonial ? 'bg-pink-400' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gradient-to-r from-pink-500 to-blue-500 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Wellness Journey?</h2>
          <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already improving their mental health with our comprehensive platform. Get started today - it's completely free!
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={() => navigate('/profile')}
              className="bg-white text-pink-600 font-bold px-8 py-4 rounded-full hover:bg-opacity-90 transition-all hover:shadow-lg flex items-center justify-center"
            >
              <User className="mr-2 w-5 h-5" />
              Create Free Account
            </button>
            <button 
              onClick={() => navigate('/chat')}
              className="bg-pink-600 text-white font-bold px-8 py-4 rounded-full hover:bg-pink-700 transition-all hover:shadow-lg flex items-center justify-center"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              Try AI Chat Now
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center mb-4">
                <Sprout className="mr-2 text-green-400" size={28} />
                <span className="text-2xl font-bold">Serenify AI</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-4">
                Your trusted partner in mental wellness, providing AI-powered support and evidence-based tools for better mental health.
              </p>
              <div className="flex space-x-4">
                <Facebook className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Twitter className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Instagram className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Linkedin className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><button onClick={() => navigate('/')} className="text-gray-400 hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => navigate('/about')} className="text-gray-400 hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => navigate('/chat')} className="text-gray-400 hover:text-white transition-colors">AI Chat</button></li>
                <li><button onClick={() => navigate('/mood')} className="text-gray-400 hover:text-white transition-colors">Mood Tracker</button></li>
                <li><button onClick={() => navigate('/activities')} className="text-gray-400 hover:text-white transition-colors">Wellness Activities</button></li>
                <li><button onClick={() => navigate('/resources')} className="text-gray-400 hover:text-white transition-colors">Resources</button></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Support</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold mb-4">Contact Us</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-gray-400 mr-3" />
                  <span className="text-gray-400">support@healthcompany.com</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-gray-400 mr-3" />
                  <span className="text-gray-400">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                  <span className="text-gray-400">New York, NY 10001</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 Serenify AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <button
        onClick={() => navigate('/chat')}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full shadow-2xl flex items-center justify-center hover:shadow-xl transition-all hover:scale-110 z-50"
      >
        <MessageCircle className="text-white" size={28} />
      </button>
    </div>
  );
};

export default Home;