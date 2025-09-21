# WellMind - AI-Powered Mental Wellness App

A modern, responsive React application designed to support mental wellness through AI-powered conversations, mood tracking, and wellness activities. Built with TypeScript, Vite, and Tailwind CSS.

## 🌟 Features

### Core Functionality
- **AI Chat Assistant**: Powered by Google Gemini AI for empathetic, culturally-aware conversations in English, Hindi, and Hinglish
- **Mood Tracking**: Daily mood logging with AI-generated insights and trend analysis
- **Wellness Activities**: Personalized breathing exercises, mindfulness practices, and journaling prompts
- **Resource Library**: Curated mental health resources in multiple languages
- **User Profile**: Personal dashboard with progress tracking and achievements
- **Emergency Support**: Quick access to mental health helplines and crisis resources

### Technical Features
- **Responsive Design**: Mobile-first approach with modern UI/UX
- **Local Storage**: Offline-first data persistence
- **Real-time AI**: Integration with Google Gemini for intelligent responses
- **Smooth Animations**: Framer Motion for enhanced user experience
- **Type Safety**: Full TypeScript implementation
- **Modern Styling**: Tailwind CSS with custom design system

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wellmind
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── About/           # About page component
│   ├── Activities/       # Wellness activities
│   ├── Auth/            # User onboarding
│   ├── Chat/            # AI chat interface
│   ├── Home/            # Dashboard/home page
│   ├── Layout/          # Header, navigation
│   ├── Mood/            # Mood tracking
│   ├── Profile/         # User profile
│   └── Resources/       # Resource library
├── data/                # Static data and resources
├── services/            # API and storage services
├── styles/              # Tailwind CSS styles
├── types/               # TypeScript type definitions
├── App.tsx              # Main application component
└── main.tsx             # Application entry point
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library with hooks
- **TypeScript** - Type safety and better development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Lucide React** - Icon library

### AI & Services
- **Google Gemini AI** - AI conversation and insights
- **Local Storage** - Data persistence
- **Date-fns** - Date manipulation utilities

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 🎨 Design System

The application uses a custom design system built on Tailwind CSS with:

### Color Palette
- **Primary**: Pink gradients (`from-pink-300 to-blue-300`)
- **Secondary**: Blue accents
- **Background**: Soft gradient backgrounds
- **Text**: Gray scale for readability

### Typography
- **Headings**: Custom heading classes (heading-xl, heading-lg, etc.)
- **Body Text**: Responsive body text with proper line heights
- **Font Weights**: Semibold for emphasis, regular for body text

### Components
- **Cards**: Modern cards with shadows and hover effects
- **Buttons**: Gradient buttons with smooth transitions
- **Forms**: Styled inputs with focus states
- **Navigation**: Bottom navigation with active states

## 🔧 Configuration

### Environment Variables
- `VITE_GEMINI_API_KEY`: Required for AI functionality

### Tailwind Configuration
Custom theme extensions in `tailwind.config.js`:
- Extended color palette
- Custom spacing values
- Border radius utilities

### TypeScript Configuration
- Strict type checking enabled
- Path mapping for clean imports
- React-specific type definitions

## 📱 Features in Detail

### AI Chat Assistant
- **Multilingual Support**: Responds in English, Hindi, and Hinglish
- **Cultural Awareness**: Understands Indian context and family dynamics
- **Emergency Detection**: Identifies crisis situations and provides resources
- **Contextual Responses**: Maintains conversation context

### Mood Tracking
- **Daily Logging**: Simple 1-5 scale mood tracking
- **AI Insights**: Personalized mood analysis and suggestions
- **Trend Analysis**: Visual mood patterns over time
- **Notes**: Optional mood notes for better context

### Wellness Activities
- **Personalized Recommendations**: AI-generated activities based on mood
- **Multiple Types**: Breathing, mindfulness, journaling, creative activities
- **Progress Tracking**: Activity completion and streaks
- **Cultural Relevance**: Activities tailored for Indian users

### Resource Library
- **Curated Content**: Mental health articles, videos, and podcasts
- **Multilingual Resources**: Content in English, Hindi, and Hinglish
- **Categorized**: Resources organized by topics and tags
- **Emergency Contacts**: Quick access to helplines

## 🚀 Deployment

### Build Process
```bash
npm run build
```

### Environment Setup
1. Set up your Gemini API key
2. Configure any additional environment variables
3. Build and deploy the `dist` folder

### Hosting Options
- **Vercel**: Recommended for React applications
- **Netlify**: Easy deployment with continuous integration
- **GitHub Pages**: Free hosting for public repositories
- **AWS S3**: Static website hosting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- **Backend Integration**: User authentication and cloud storage
- **Social Features**: Community support and sharing
- **Advanced Analytics**: Detailed mood and activity insights
- **Offline Support**: Enhanced offline functionality
- **Push Notifications**: Reminder and motivation features
- **Therapist Integration**: Professional mental health support

## 🙏 Acknowledgments

- Google Gemini AI for intelligent conversation capabilities
- Tailwind CSS team for the excellent utility framework
- React and TypeScript communities for continuous improvements
- Mental health professionals who provided guidance on content and features

---

**WellMind** - Supporting mental wellness through technology and empathy. 💙
