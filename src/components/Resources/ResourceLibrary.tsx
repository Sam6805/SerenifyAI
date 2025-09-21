import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  ExternalLink, 
  BookOpen, 
  Video, 
  Headphones,
  Filter,
  Globe,
  Heart
} from 'lucide-react';
import { resources } from '../../data/resources';
import { Resource } from '../../types';

const ResourceLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const typeIcons = {
    article: BookOpen,
    video: Video,
    podcast: Headphones
  };

  const languageLabels = {
    english: 'English',
    hindi: 'हिंदी',
    hinglish: 'Hinglish'
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    const matchesLanguage = selectedLanguage === 'all' || resource.language === selectedLanguage;
    
    return matchesSearch && matchesType && matchesLanguage;
  });

  const getPersonalizedRecommendations = () => {
    // In a real app, this would use AI to recommend based on user's mood patterns
    const shuffled = [...resources].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  };

  const personalizedResources = getPersonalizedRecommendations();

  return (
    <div className="p-4 sm:p-6 space-y-6 sm:space-y-8">
      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="modern-card"
      >
        <div className="space-y-5 sm:space-y-6">
          {/* Search */}
          <div className="relative">
            <Search size={20} className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 sm:size-6" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search resources, topics, or tags..."
              className="modern-input pl-10 sm:pl-12 py-3 sm:py-4 text-sm sm:text-base"
            />
          </div>

          {/* Filter Toggle */}
          <div className="flex-between">
            <p className="body-sm sm:body-md text-gray-600">
              {filteredResources.length} resources found
            </p>
            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center text-blue-600 hover:text-blue-700 transition-colors font-medium text-sm sm:text-base"
              whileTap={{ scale: 0.95 }}
            >
              <Filter size={16} className="mr-1.5 sm:mr-2 sm:size-5" />
              Filters
            </motion.button>
          </div>

          {/* Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="grid grid-cols-1 gap-4 sm:gap-6 pt-4 sm:pt-6 border-t border-gray-200"
            >
              <div className="form-field">
                <label className="form-label body-sm sm:body-md">Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="modern-input py-2.5 sm:py-3 text-sm sm:text-base"
                >
                  <option value="all">All Types</option>
                  <option value="article">Articles</option>
                  <option value="video">Videos</option>
                  <option value="podcast">Podcasts</option>
                </select>
              </div>
              
              <div className="form-field">
                <label className="form-label body-sm sm:body-md">Language</label>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="modern-input py-2.5 sm:py-3 text-sm sm:text-base"
                >
                  <option value="all">All Languages</option>
                  <option value="english">English</option>
                  <option value="hindi">हिंदी</option>
                  <option value="hinglish">Hinglish</option>
                </select>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Personalized Recommendations */}
      {searchQuery === '' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-pink-200 shadow-lg"
        >
          <div className="flex-start mb-5 sm:mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-pink-500 rounded-xl sm:rounded-2xl flex-center mr-3 sm:mr-4">
              <Heart size={20} className="text-white sm:size-6" />
            </div>
            <div>
              <h3 className="heading-sm sm:heading-md text-pink-800">Recommended for You</h3>
              <p className="text-pink-700 body-sm sm:body-md">Based on your recent mood patterns and interests</p>
            </div>
          </div>
          
          <div className="grid gap-3 sm:gap-4">
            {personalizedResources.map((resource, index) => {
              const IconComponent = typeIcons[resource.type];
              return (
                <motion.div
                  key={resource.id}
                  className="bg-white p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-pink-100 hover:shadow-md transition-all duration-300 ease-in-out"
                  whileHover={{ scale: 1.02 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex-between">
                    <div className="flex-start flex-1">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-pink-100 rounded-lg sm:rounded-xl flex-center mr-3 sm:mr-4">
                        <IconComponent size={16} className="text-pink-600 sm:size-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 mb-1.5 sm:mb-2 body-md sm:body-lg">{resource.title}</h4>
                        <p className="text-gray-600 mb-2.5 sm:mb-3 body-sm">{resource.description}</p>
                        <div className="flex-start body-xs sm:body-sm text-gray-500">
                          <Globe size={14} className="mr-1.5 sm:mr-2 sm:size-4" />
                          <span>{languageLabels[resource.language]}</span>
                        </div>
                      </div>
                    </div>
                    <motion.a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 sm:p-3 text-pink-600 hover:bg-pink-50 rounded-lg sm:rounded-xl transition-colors duration-300 ease-in-out"
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={16} className="sm:size-5" />
                    </motion.a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* All Resources */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-5 sm:space-y-6"
      >
        <h3 className="heading-sm sm:heading-md">All Resources</h3>
        
        {filteredResources.length === 0 ? (
          <div className="modern-card text-center py-8 sm:py-12">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full mx-auto mb-5 sm:mb-6 flex-center">
              <Search size={24} className="text-gray-400 sm:size-32" />
            </div>
            <h3 className="heading-sm sm:heading-md text-gray-800 mb-2 sm:mb-3">No resources found</h3>
            <p className="text-gray-600 body-md">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-5">
            {filteredResources.map((resource, index) => {
              const IconComponent = typeIcons[resource.type];
              return (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="modern-card"
                >
                  <div className="flex-between">
                    <div className="flex-start flex-1">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-100 rounded-xl sm:rounded-2xl flex-center mr-4 sm:mr-5 shadow-sm">
                        <IconComponent size={20} className="text-blue-600 sm:size-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="heading-xs sm:heading-sm text-gray-800 mb-2 sm:mb-3">{resource.title}</h3>
                        <p className="text-gray-600 mb-3 sm:mb-4 body-sm">{resource.description}</p>
                        
                        <div className="flex-between flex-wrap gap-3 sm:gap-4">
                          <div className="flex-start space-x-4 sm:space-x-5 body-sm text-gray-500">
                            <div className="flex-start">
                              <Globe size={14} className="mr-1.5 sm:mr-2 sm:size-4" />
                              <span>{languageLabels[resource.language]}</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {resource.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 sm:px-3 sm:py-1 bg-gray-100 text-gray-600 text-xs sm:text-sm rounded-full"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <motion.a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 sm:p-4 text-blue-600 hover:bg-blue-50 rounded-xl sm:rounded-2xl transition-colors duration-300 ease-in-out ml-4 sm:ml-5 shadow-sm"
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={20} className="sm:size-6" />
                    </motion.a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ResourceLibrary;