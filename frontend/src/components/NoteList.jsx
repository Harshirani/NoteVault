import './NoteList.css';

function NoteList({ notes, onEdit, onDelete }) {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <p>No notes yet. Create your first note!</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="note-list">
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <div className="note-header">
            <h3>{note.title}</h3>
            <div className="note-actions">
              <button 
                className="btn-edit" 
                onClick={() => onEdit(note)}
                title="Edit note"
              >
                ✏️
              </button>
              <button 
                className="btn-delete" 
                onClick={() => onDelete(note.id)}
                title="Delete note"
              >
                🗑️
              </button>
            </div>
          </div>
          {note.content && (
            <p className="note-content">{note.content}</p>
          )}
          <div className="note-footer">
            <span className="note-date">
              {note.updated_at !== note.created_at 
                ? `Updated: ${formatDate(note.updated_at)}`
                : `Created: ${formatDate(note.created_at)}`
              }
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default NoteList;

