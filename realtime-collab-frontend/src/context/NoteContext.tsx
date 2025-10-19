import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { NoteContextType, Note } from '../types';
import { notesApi } from '../api/notes';
import { initSocket } from '../socket/socket';
import { useAuth } from './AuthContext';

const NoteContext = createContext<NoteContextType | undefined>(undefined);

export const NoteProvider = ({ children }: { children: ReactNode }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      refreshNotes();

      const socket = initSocket();

      socket.on('note-created', (note: Note) => {
        setNotes((prev) => [note, ...prev]);
      });

      socket.on('note-updated', (updatedNote: Note) => {
        setNotes((prev) =>
          prev.map((note) => (note._id === updatedNote._id ? updatedNote : note))
        );
        if (selectedNote?._id === updatedNote._id) {
          setSelectedNote(updatedNote);
        }
      });

      socket.on('note-deleted', (deletedNoteId: string) => {
        setNotes((prev) => prev.filter((note) => note._id !== deletedNoteId));
        if (selectedNote?._id === deletedNoteId) {
          setSelectedNote(null);
        }
      });

      return () => {
        socket.off('note-created');
        socket.off('note-updated');
        socket.off('note-deleted');
      };
    }
  }, [user, selectedNote]);

  const refreshNotes = async () => {
    setLoading(true);
    try {
      const fetchedNotes = await notesApi.getAll();
      setNotes(fetchedNotes);
    } catch (error) {
      console.error('Failed to fetch notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (title: string, content: string) => {
    setLoading(true);
    try {
      const newNote = await notesApi.create(title, content);
      setNotes((prev) => [newNote, ...prev]);
      setSelectedNote(newNote);
    } finally {
      setLoading(false);
    }
  };

  const updateNote = async (id: string, updates: Partial<Note>) => {
    try {
      const updatedNote = await notesApi.update(id, updates);
      setNotes((prev) =>
        prev.map((note) => (note._id === id ? updatedNote : note))
      );
      if (selectedNote?._id === id) {
        setSelectedNote(updatedNote);
      }
    } catch (error) {
      console.error('Failed to update note:', error);
    }
  };

  const deleteNote = async (id: string) => {
    try {
      await notesApi.delete(id);
      setNotes((prev) => prev.filter((note) => note._id !== id));
      if (selectedNote?._id === id) {
        setSelectedNote(null);
      }
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
  };

  const togglePin = async (id: string) => {
    const note = notes.find((n) => n._id === id);
    if (note) {
      await updateNote(id, { pinned: !note.pinned });
    }
  };

  const selectNote = (note: Note | null) => {
    setSelectedNote(note);
  };

  return (
    <NoteContext.Provider
      value={{
        notes,
        selectedNote,
        selectNote,
        createNote,
        updateNote,
        deleteNote,
        togglePin,
        refreshNotes,
        loading,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error('useNotes must be used within NoteProvider');
  }
  return context;
};
