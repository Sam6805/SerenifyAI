export interface User {
  id: string;
  nickname: string;
  avatar: string;
  createdAt: Date;
  lastActive: Date;
}

export interface MoodEntry {
  id: string;
  userId: string;
  mood: number; // 1-5 scale
  moodEmoji: string;
  note?: string;
  timestamp: Date;
  aiInsight?: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  message: string;
  isAI: boolean;
  timestamp: Date;
  type: 'text' | 'emergency' | 'activity';
}

export interface WellnessActivity {
  id: string;
  title: string;
  description: string;
  type: 'breathing' | 'journaling' | 'mindfulness';
  duration: number; // in minutes
  steps: string[];
  completed?: boolean;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  type: 'article' | 'video' | 'podcast';
  language: 'hindi' | 'english' | 'hinglish';
  tags: string[];
}

export interface EmergencyContact {
  name: string;
  number: string;
  description: string;
  available: string;
}