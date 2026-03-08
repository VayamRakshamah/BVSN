// API Service for contact form
import apiClient from '@/lib/api';

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export const contactService = {
  submitForm: async (data: ContactFormData) => {
    try {
      const response = await apiClient.post('/contact', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

// API Service for profiles
export const profileService = {
  getAll: async (page: number = 1, limit: number = 10) => {
    try {
      const response = await apiClient.get('/profiles', { params: { page, limit } });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (userId: string) => {
    try {
      const response = await apiClient.get(`/profiles/${userId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

// API Service for activities
export const activityService = {
  getAll: async (page: number = 1, limit: number = 10) => {
    try {
      const response = await apiClient.get('/activities', { params: { page, limit } });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (activityId: string) => {
    try {
      const response = await apiClient.get(`/activities/${activityId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  join: async (activityId: string) => {
    try {
      const response = await apiClient.post(`/activities/${activityId}/join`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

// API Service for gallery/media
export const mediaService = {
  getAll: async (page: number = 1, limit: number = 10) => {
    try {
      const response = await apiClient.get('/media', { params: { page, limit } });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

