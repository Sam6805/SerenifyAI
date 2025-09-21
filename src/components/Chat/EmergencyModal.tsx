import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Phone, X } from 'lucide-react';
import { emergencyContacts } from '../../data/resources';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex-center p-4 z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[80vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-between mb-6">
              <div className="flex-start">
                <div className="w-12 h-12 bg-red-100 rounded-2xl flex-center mr-4">
                  <Heart size={24} className="text-red-600" />
                </div>
                <div>
                  <h2 className="heading-md text-gray-800">You're Not Alone</h2>
                  <p className="text-gray-600 body-md">Immediate support available</p>
                </div>
              </div>
              <motion.button
                onClick={onClose}
                className="btn-icon-primary p-2 rounded-xl"
                whileTap={{ scale: 0.95 }}
              >
                <X size={24} className="text-gray-500" />
              </motion.button>
            </div>

            <div className="space-y-6">
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                <p className="text-red-800 body-sm leading-tight text-xs">
                  I'm concerned about what you've shared. Your life has value and there are people who want to help. 
                  Please consider reaching out to these professional support services immediately.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="heading-sm text-gray-800">Emergency Helplines (India)</h3>
                <div className="grid gap-4">
                  {emergencyContacts.map((contact) => (
                    <div key={contact.name} className="border border-gray-200 rounded-2xl p-5 shadow-sm">
                      <div className="flex-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800 body-lg">{contact.name}</h4>
                          <p className="text-gray-600 mb-3 body-md">{contact.description}</p>
                          <p className="body-sm text-gray-500">Available: {contact.available}</p>
                        </div>
                        <motion.a
                          href={`tel:${contact.number}`}
                          className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 ease-in-out shadow-md hover:shadow-lg ml-4"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Phone size={20} />
                          <span className="body-md font-semibold">Call</span>
                        </motion.a>
                      </div>
                      <p className="body-md font-mono text-gray-700 mt-4 bg-gray-100 px-4 py-3 rounded-xl">
                        {contact.number}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                <h4 className="font-semibold text-blue-800 mb-4 body-lg">Remember:</h4>
                <ul className="text-blue-700 body-md space-y-2">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3">•</span>
                    <span>Crisis feelings are temporary</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3">•</span>
                    <span>Professional help is available 24/7</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3">•</span>
                    <span>You deserve support and care</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3">•</span>
                    <span>Tomorrow can feel different</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                <motion.button
                  onClick={onClose}
                  className="flex-1 bg-gray-200 text-gray-800 py-4 rounded-xl font-semibold hover:bg-gray-300 transition-colors body-md"
                  whileTap={{ scale: 0.95 }}
                >
                  I'll Consider This
                </motion.button>
                <motion.a
                  href="tel:91-9820466726"
                  className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-xl font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 ease-in-out text-center shadow-md hover:shadow-lg body-md"
                  whileTap={{ scale: 0.95 }}
                >
                  Call AASRA Now
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EmergencyModal;