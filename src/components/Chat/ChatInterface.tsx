import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, AlertTriangle } from 'lucide-react';
import { ChatMessage } from '../../types';
import { geminiService } from '../../services/geminiService';
import { storageService } from '../../services/storageService';
import EmergencyModal from './EmergencyModal';
import { v4 as uuidv4 } from 'uuid';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedMessages = storageService.getChatMessages();
    setMessages(savedMessages);

    if (savedMessages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: uuidv4(),
        userId: 'ai',
        message:
          "Namaste! 🙏 I'm WellMind AI, your compassionate mental wellness companion. I'm here to listen without judgment and support you through life's challenges. Whether you're feeling stressed about studies, relationships, career pressures, or just need someone to talk to, I'm here for you. How are you feeling today? 💙",
        isAI: true,
        timestamp: new Date(),
        type: 'text',
      };
      setMessages([welcomeMessage]);
      storageService.saveChatMessage(welcomeMessage);
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: uuidv4(),
      userId: 'user',
      message: inputMessage,
      isAI: false,
      timestamp: new Date(),
      type: 'text',
    };

    setMessages((prev) => [...prev, userMessage]);
    storageService.saveChatMessage(userMessage);

    if (geminiService.detectEmergency(inputMessage)) {
      setShowEmergencyModal(true);
    }

    setInputMessage('');
    setIsTyping(true);

    try {
      const response = await geminiService.getChatResponse(inputMessage);

      const aiMessage: ChatMessage = {
        id: uuidv4(),
        userId: 'ai',
        message: response,
        isAI: true,
        timestamp: new Date(),
        type: 'text',
      };

      setMessages((prev) => [...prev, aiMessage]);
      storageService.saveChatMessage(aiMessage);
    } catch (error) {
      console.error('Error getting AI response:', error);

      const errorMessage: ChatMessage = {
        id: uuidv4(),
        userId: 'ai',
        message:
          "I'm having trouble connecting right now. Please check your internet connection or try again in a moment. I'm here to support you. 💙",
        isAI: true,
        timestamp: new Date(),
        type: 'text',
      };

      setMessages((prev) => [...prev, errorMessage]);
      storageService.saveChatMessage(errorMessage);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4 sm:space-y-6">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex ${
                message.isAI ? 'justify-start' : 'justify-end'
              }`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[85%] rounded-xl sm:rounded-2xl px-4 py-3 sm:px-5 sm:py-4 shadow-sm transition-all duration-300 ease-in-out ${
                  message.isAI
                    ? 'bg-white text-gray-800 border border-gray-100'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                }`}
              >
                {message.isAI && (
                  <div className="flex items-center mb-1.5 sm:mb-2">
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full mr-1.5 sm:mr-2" />
                    <span className="text-[10px] sm:text-xs font-semibold">WellMind AI</span>
                  </div>
                )}
                <p className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">
                  {message.message}
                </p>
                <p
                  className={`text-[10px] sm:text-[11px] mt-2 sm:mt-3 ${
                    message.isAI ? 'text-gray-400' : 'text-blue-200'
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

       {/* Typing indicator */}
{isTyping && (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex justify-start"
  >
    <div className="bg-white rounded-full px-2.5 py-1.5 sm:px-3 sm:py-2 border border-gray-200 shadow-sm inline-flex items-center space-x-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-gray-400 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  </motion.div>
)}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-gray-200 p-3 sm:p-4 bg-white">
        <div className="flex items-end space-x-2 sm:space-x-3">
          <div className="flex-1 relative">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Share what's on your mind..."
              className="w-full resize-none rounded-xl border border-gray-300 bg-gray-50 px-3 py-2.5 sm:px-4 sm:py-3 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none min-h-[44px] sm:min-h-[56px]"
              rows={1}
            />
          </div>
          <motion.button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className={`p-3 sm:p-4 rounded-full transition-all duration-300 ease-in-out shadow-lg ${
              inputMessage.trim() && !isTyping
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <Send size={20} className="sm:size-6" />
          </motion.button>
        </div>

      </div>

      <EmergencyModal
        isOpen={showEmergencyModal}
        onClose={() => setShowEmergencyModal(false)}
      />
    </div>
  );
};

export default ChatInterface;