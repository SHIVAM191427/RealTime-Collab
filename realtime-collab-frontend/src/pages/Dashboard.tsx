import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../context/NoteContext';
import { NoteCard } from '../components/NoteCard';
import { NoteEditor } from '../components/NoteEditor';
import { Button } from '../components/Button';
import { LogOut, Plus, Search } from 'lucide-react';

export const Dashboard = () => {
  const { user, logout } = useAuth();
  const {
    notes,
    selectedNote,
    selectNote,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    loading,
  } = useNotes();
  const [searchQuery, setSearchQuery] = useState('');

  const handleCreateNote = async () => {
    await createNote('Untitled Note', '');
  };

  const handleSaveNote = async (title: string, content: string) => {
    if (selectedNote) {
      await updateNote(selectedNote._id, { title, content });
    }
  };

  const handleDeleteNote = async (id: string) => {
    if (confirm('Are you sure you want to delete this note?')) {
      await deleteNote(id);
    }
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pinnedNotes = filteredNotes.filter((note) => note.pinned);
  const unpinnedNotes = filteredNotes.filter((note) => !note.pinned);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Notes</h1>
          <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
        </div>
        <Button variant="ghost" onClick={logout}>
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4 space-y-3">
            <Button fullWidth onClick={handleCreateNote} disabled={loading}>
              <Plus className="w-4 h-4 mr-2" />
              New Note
            </Button>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4 space-y-4">
            {loading && notes.length === 0 ? (
              <div className="text-center text-gray-500 py-8">Loading...</div>
            ) : (
              <>
                {pinnedNotes.length > 0 && (
                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">
                      Pinned
                    </h3>
                    <div className="space-y-2">
                      {pinnedNotes.map((note) => (
                        <NoteCard
                          key={note._id}
                          note={note}
                          isSelected={selectedNote?._id === note._id}
                          onClick={() => selectNote(note)}
                          onDelete={() => handleDeleteNote(note._id)}
                          onTogglePin={() => togglePin(note._id)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {unpinnedNotes.length > 0 && (
                  <div>
                    {pinnedNotes.length > 0 && (
                      <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2 mt-4">
                        All Notes
                      </h3>
                    )}
                    <div className="space-y-2">
                      {unpinnedNotes.map((note) => (
                        <NoteCard
                          key={note._id}
                          note={note}
                          isSelected={selectedNote?._id === note._id}
                          onClick={() => selectNote(note)}
                          onDelete={() => handleDeleteNote(note._id)}
                          onTogglePin={() => togglePin(note._id)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {filteredNotes.length === 0 && !loading && (
                  <div className="text-center text-gray-500 py-8">
                    {searchQuery
                      ? 'No notes found'
                      : 'No notes yet. Create your first note!'}
                  </div>
                )}
              </>
            )}
          </div>
        </aside>

        <main className="flex-1 overflow-hidden">
          <NoteEditor
            note={selectedNote}
            onSave={handleSaveNote}
            onClose={() => selectNote(null)}
          />
        </main>
      </div>
    </div>
  );
};
