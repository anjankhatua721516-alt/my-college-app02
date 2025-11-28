import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const api = {
  // Generic CRUD
  get: async (endpoint: string) => {
    const response = await axios.get(`${API_URL}/${endpoint}`);
    return response.data;
  },
  post: async (endpoint: string, data: any) => {
    const response = await axios.post(`${API_URL}/${endpoint}`, data);
    return response.data;
  },
  put: async (endpoint: string, id: string, data: any) => {
    const response = await axios.put(`${API_URL}/${endpoint}/${id}`, data);
    return response.data;
  },
  delete: async (endpoint: string, id: string) => {
    const response = await axios.delete(`${API_URL}/${endpoint}/${id}`);
    return response.data;
  },

  // Specific Endpoints (for convenience)
  faculty: {
    getAll: () => api.get('faculty'),
    create: (data: any) => api.post('faculty', data),
    update: (id: string, data: any) => api.put('faculty', id, data),
    delete: (id: string) => api.delete('faculty', id),
  },
  placements: {
    getAll: () => api.get('placement'),
    create: (data: any) => api.post('placement', data),
    update: (id: string, data: any) => api.put('placement', id, data),
    delete: (id: string) => api.delete('placement', id),
  },
  notices: {
    getAll: () => api.get('notice'),
    create: (data: any) => api.post('notice', data),
    update: (id: string, data: any) => api.put('notice', id, data),
    delete: (id: string) => api.delete('notice', id),
  },
  gallery: {
    getAll: () => api.get('gallery'),
    create: (data: any) => api.post('gallery', data),
    update: (id: string, data: any) => api.put('gallery', id, data),
    delete: (id: string) => api.delete('gallery', id),
  },
  resources: {
    getAll: () => api.get('resource'),
    create: (data: any) => api.post('resource', data),
    update: (id: string, data: any) => api.put('resource', id, data),
    delete: (id: string) => api.delete('resource', id),
  },
  syllabus: {
    getAll: () => api.get('syllabus'),
    create: (data: any) => api.post('syllabus', data),
    update: (id: string, data: any) => api.put('syllabus', id, data),
    delete: (id: string) => api.delete('syllabus', id),
  },
  messages: {
    getAll: () => api.get('message'),
    create: (data: any) => api.post('message', data),
    delete: (id: string) => api.delete('message', id),
  },
  
  // Singletons
  siteConfig: {
    get: () => api.get('siteconfig'),
    update: (data: any) => api.post('siteconfig', data), // Using POST as per backend route
  },
  hero: {
    get: () => api.get('hero'),
    update: (data: any) => api.post('hero', data), // Using POST as per backend route
  }
};
