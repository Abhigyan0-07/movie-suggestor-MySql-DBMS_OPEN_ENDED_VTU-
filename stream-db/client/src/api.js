import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const api = {
  getAllContent: async (genre) => {
    const params = genre ? { genre } : {};
    const response = await axios.get(`${API_URL}/content`, { params });
    return response.data;
  },
  
  getHistory: async (userId) => {
    const response = await axios.get(`${API_URL}/history/${userId}`);
    return response.data;
  },

  addToHistory: async (userId, contentId) => {
    await axios.post(`${API_URL}/history`, { user_id: userId, content_id: contentId });
  },

  getGenres: async () => {
    const response = await axios.get(`${API_URL}/genres`);
    return response.data;
  },

  signup: async (username, email, password) => {
    const response = await axios.post(`${API_URL}/signup`, { username, email, password });
    return response.data;
  },

  login: async (email, password) => {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    return response.data;
  },

  getWatchProviders: async (title) => {
    try {
      const response = await axios.get(`${API_URL}/watch-providers`, { params: { title } });
      return response.data;
    } catch (error) {
       console.error("Failed to fetch watch providers", error);
       return { link: null };
    }
  }
};
