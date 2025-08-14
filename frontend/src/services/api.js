import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const emojiService = {
  generateEmoji: async (text) => {
    try {
      const response = await api.post('/generate-emoji', { text });
      return response.data;
    } catch (error) {
      console.error('Error generating emoji:', error);
      throw error;
    }
  },

  getHistory: async () => {
    try {
      const response = await api.get('/history');
      return response.data;
    } catch (error) {
      console.error('Error fetching history:', error);
      throw error;
    }
  },
};

export default api;