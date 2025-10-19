import api from './axios';
import { Note } from '../types';

export const notesApi = {
  getAll: async (): Promise<Note[]> => {
    const response = await api.get('/notes');
    return response.data;
  },

  create: async (title: string, content: string): Promise<Note> => {
    const response = await api.post('/notes', { title, content });
    return response.data;
  },

  update: async (id: string, updates: Partial<Note>): Promise<Note> => {
    const response = await api.put(`/notes/${id}`, updates);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/notes/${id}`);
  },
};
