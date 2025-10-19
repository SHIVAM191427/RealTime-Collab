import { FileText, Pin, Trash2 } from 'lucide-react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  isSelected: boolean;
  onClick: () => void;
  onDelete: () => void;
  onTogglePin: () => void;
}

export const NoteCard = ({
  note,
  isSelected,
  onClick,
  onDelete,
  onTogglePin,
}: NoteCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-lg cursor-pointer transition-all hover:shadow-md ${
        isSelected
          ? 'bg-blue-50 border-2 border-blue-500'
          : 'bg-white border border-gray-200 hover:border-gray-300'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <FileText className="w-5 h-5 text-gray-400 flex-shrink-0" />
          <h3 className="font-semibold text-gray-800 truncate">
            {note.title || 'Untitled'}
          </h3>
        </div>
        <div className="flex items-center gap-1 ml-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin();
            }}
            className={`p-1 rounded hover:bg-gray-100 transition-colors ${
              note.pinned ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Pin className="w-4 h-4" fill={note.pinned ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1 rounded hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-600 line-clamp-2 mb-2">
        {note.content || 'No content'}
      </p>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>Updated {formatDate(note.updatedAt)}</span>
        {note.collaborators.length > 0 && (
          <span>{note.collaborators.length} collaborator(s)</span>
        )}
      </div>
    </div>
  );
};
