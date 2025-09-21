import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Sprout, Leaf, Users, Shield, MessageCircle } from 'lucide-react';

const About: React.FC = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We believe everyone deserves empathetic support for their mental wellness journey.'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data stays private and secure. We never share your personal information.'
    },
    {
      icon: Sprout,
      title: 'Growth Mindset',
      description: 'We foster personal growth through guided activities and AI-powered insights.'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with others on similar journeys in a safe, supportive environment.'
    }
  ];

  const team = [
    {
      name: 'Sampada Kalyani',
      role: 'Full Stack Developer',
      bio: '15+ years of experience in cognitive behavioral therapy and adolescent mental health.'
    },
    {
      name: 'Raj Patel',
      role: 'AI Ethics Specialist',
      bio: 'Ensuring our technology supports wellness while maintaining human dignity.'
    },
    {
      name: 'Ananya Gupta',
      role: 'Wellness Director',
      bio: 'Creating meaningful wellness experiences that resonate with Indian youth culture.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-pink-200 to-blue-200 py-16 sm:py-24">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full"></div>
          <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-white rounded-full"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white bg-opacity-80 rounded-full flex items-center justify-center">
                <Heart className="text-pink-500" size={40} />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
              About WellMind
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Empowering Indian youth with accessible, culturally relevant mental wellness support
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                WellMind was founded with a simple yet powerful vision: to make mental wellness 
                support accessible, relatable, and stigma-free for Indian youth. We understand 
                the unique challenges faced by young people in India, from academic pressure to 
                career uncertainty, family expectations to social media stress.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our platform combines cutting-edge AI technology with culturally sensitive 
                approaches to provide 24/7 emotional support, personalized wellness activities, 
                and resources that speak directly to the Indian youth experience.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <div className="flex items-center bg-white bg-opacity-70 backdrop-blur-sm rounded-full px-6 py-3 shadow-sm">
                  <Leaf className="text-green-500 mr-2" size={20} />
                  <span className="font-medium text-gray-700">Eco-Conscious</span>
                </div>
                <div className="flex items-center bg-white bg-opacity-70 backdrop-blur-sm rounded-full px-6 py-3 shadow-sm">
                  <Sprout className="text-green-500 mr-2" size={20} />
                  <span className="font-medium text-gray-700">Growth-Focused</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-blue-100 rounded-3xl p-8 shadow-xl">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white bg-opacity-80 rounded-2xl p-6 shadow-md">
                  <div className="text-3xl mb-4">🌱</div>
                  <h3 className="font-bold text-gray-800 mb-2">Culturally Relevant</h3>
                  <p className="text-sm text-gray-600">Content designed for Indian youth</p>
                </div>
                <div className="bg-white bg-opacity-80 rounded-2xl p-6 shadow-md mt-8">
                  <div className="text-3xl mb-4">💬</div>
                  <h3 className="font-bold text-gray-800 mb-2">Hinglish Support</h3>
                  <p className="text-sm text-gray-600">Communicate in your comfort language</p>
                </div>
                <div className="bg-white bg-opacity-80 rounded-2xl p-6 shadow-md">
                  <div className="text-3xl mb-4">🔒</div>
                  <h3 className="font-bold text-gray-800 mb-2">100% Private</h3>
                  <p className="text-sm text-gray-600">Your data never leaves your device</p>
                </div>
                <div className="bg-white bg-opacity-80 rounded-2xl p-6 shadow-md mt-8">
                  <div className="text-3xl mb-4">🆓</div>
                  <h3 className="font-bold text-gray-800 mb-2">Completely Free</h3>
                  <p className="text-sm text-gray-600">No hidden costs or subscriptions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16 sm:py-24 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do at WellMind
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-blue-400 rounded-full flex items-center justify-center mb-4">
                  <value.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Our Team
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div 
                key={index} 
                className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-pink-300 to-blue-300 rounded-full mx-auto mb-6 flex items-center justify-center text-2xl">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-pink-500 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 sm:py-24 bg-gradient-to-r from-pink-200 to-blue-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
            Join thousands of young people who have found support and growth through WellMind
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => navigate('/chat')}
              className="bg-white text-gray-800 font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center"
            >
              <MessageCircle className="mr-2" size={20} />
              Chat with WellMind
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-pink-500 to-blue-500 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;