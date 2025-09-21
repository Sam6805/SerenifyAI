import { User, MoodEntry, ChatMessage, WellnessActivity } from '../types';

class StorageService {
  private getStorageKey(key: string): string {
    return `wellmind_${key}`;
  }

  // User management
  saveUser(user: User): void {
    localStorage.setItem(this.getStorageKey('user'), JSON.stringify(user));
  }

  getUser(): User | null {
    const userData = localStorage.getItem(this.getStorageKey('user'));
    if (userData) {
      const user = JSON.parse(userData);
      return {
        ...user,
        createdAt: new Date(user.createdAt),
        lastActive: new Date(user.lastActive)
      };
    }
    return null;
  }

  updateLastActive(): void {
    const user = this.getUser();
    if (user) {
      user.lastActive = new Date();
      this.saveUser(user);
    }
  }

  // Mood entries
  saveMoodEntry(entry: MoodEntry): void {
    const entries = this.getMoodEntries();
    entries.push(entry);
    localStorage.setItem(this.getStorageKey('mood_entries'), JSON.stringify(entries));
  }

  getMoodEntries(): MoodEntry[] {
    const data = localStorage.getItem(this.getStorageKey('mood_entries'));
    if (data) {
      return JSON.parse(data).map((entry: any) => ({
        ...entry,
        timestamp: new Date(entry.timestamp)
      }));
    }
    return [];
  }

  getTodaysMoodEntry(): MoodEntry | null {
    const entries = this.getMoodEntries();
    const today = new Date().toDateString();
    return entries.find(entry => entry.timestamp.toDateString() === today) || null;
  }

  // Chat messages
  saveChatMessage(message: ChatMessage): void {
    const messages = this.getChatMessages();
    messages.push(message);
    // Keep only last 100 messages for performance
    if (messages.length > 100) {
      messages.splice(0, messages.length - 100);
    }
    localStorage.setItem(this.getStorageKey('chat_messages'), JSON.stringify(messages));
  }

  getChatMessages(): ChatMessage[] {
    const data = localStorage.getItem(this.getStorageKey('chat_messages'));
    if (data) {
      return JSON.parse(data).map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      }));
    }
    return [];
  }

  // Wellness activities
  saveCompletedActivity(activity: WellnessActivity): void {
    const activities = this.getCompletedActivities();
    activities.push({ ...activity, completed: true });
    localStorage.setItem(this.getStorageKey('completed_activities'), JSON.stringify(activities));
  }

  getCompletedActivities(): WellnessActivity[] {
    const data = localStorage.getItem(this.getStorageKey('completed_activities'));
    return data ? JSON.parse(data) : [];
  }

  // Analytics
  getMoodTrends(days: number = 7): { date: string; mood: number }[] {
    const entries = this.getMoodEntries();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return entries
      .filter(entry => entry.timestamp >= cutoffDate)
      .map(entry => ({
        date: entry.timestamp.toISOString().split('T')[0],
        mood: entry.mood
      }));
  }

  getActivityStreak(): number {
    const activities = this.getCompletedActivities();
    if (activities.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateStr = checkDate.toDateString();
      
      const hasActivity = activities.some(activity => 
        new Date(activity.id).toDateString() === dateStr
      );
      
      if (hasActivity) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    
    return streak;
  }

  clearAllData(): void {
    const keys = ['user', 'mood_entries', 'chat_messages', 'completed_activities'];
    keys.forEach(key => {
      localStorage.removeItem(this.getStorageKey(key));
    });
  }
}

export const storageService = new StorageService();