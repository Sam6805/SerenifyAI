// Secure API service that proxies requests to Gemini API
const API_BASE_URL = '/api';

export const apiService = {
  // Send chat message to our backend proxy
  async getChatResponse(message: string, context?: string): Promise<string> {
    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message, context }),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error calling chat API:', error);
      throw error;
    }
  },

  // Get mood insight from our backend proxy
  async getMoodInsight(mood: number, note?: string): Promise<string> {
    try {
      const response = await fetch(`${API_BASE_URL}/mood-insight`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mood, note }),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error calling mood insight API:', error);
      throw error;
    }
  },

  // Generate wellness activity through our backend proxy
  async generateWellnessActivity(mood: number, preferences?: string[]): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/wellness-activity`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mood, preferences }),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error calling wellness activity API:', error);
      throw error;
    }
  }
};