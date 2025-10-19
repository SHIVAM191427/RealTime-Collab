export interface User {
  _id: string;
  email: string;
  name: string;
  token: string;
}

export interface Note {
  _id: string;
  title: string;
  content: string;
  owner: string;
  collaborators: string[];
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface NoteContextType {
  notes: Note[];
  selectedNote: Note | null;
  selectNote: (note: Note | null) => void;
  createNote: (title: string, content: string) => Promise<void>;
  updateNote: (id: string, updates: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  togglePin: (id: string) => Promise<void>;
  refreshNotes: () => Promise<void>;
  loading: boolean;
}
