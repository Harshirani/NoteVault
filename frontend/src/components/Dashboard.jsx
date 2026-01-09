import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { removeToken } from '../utils/auth';
import NoteForm from './NoteForm';
import NoteList from './NoteList';
import './Dashboard.css';

function Dashboard({ setIsAuthenticated }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingNote, setEditingNote] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await api.get('/notes');
      setNotes(response.data);
    } catch (error) {
      console.error('Failed to fetch notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (noteData) => {
    try {
      const response = await api.post('/notes', noteData);
      setNotes([response.data, ...notes]);
      setShowForm(false);
    } catch (error) {
      console.error('Failed to create note:', error);
      throw error;
    }
  };

  const handleUpdate = async (id, noteData) => {
    try {
      const response = await api.put(`/notes/${id}`, noteData);
      setNotes(notes.map(note => note.id === id ? response.data : note));
      setEditingNote(null);
    } catch (error) {
      console.error('Failed to update note:', error);
      throw error;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      await api.delete(`/notes/${id}`);
      setNotes(notes.filter(note => note.id !== id));
    } catch (error) {
      console.error('Failed to delete note:', error);
      alert('Failed to delete note. Please try again.');
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingNote(null);
  };

  const handleLogout = () => {
    removeToken();
    setIsAuthenticated(false);
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading notes...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>NoteVault</h1>
          <p className="platform-subtitle">My Notes</p>
        </div>
        <div className="header-actions">
          {!showForm && (
            <button className="btn-primary" onClick={() => setShowForm(true)}>
              + New Note
            </button>
          )}
          <button className="btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {showForm && (
          <NoteForm
            note={editingNote}
            onSubmit={editingNote ? (data) => handleUpdate(editingNote.id, data) : handleCreate}
            onCancel={handleCancel}
          />
        )}

        <NoteList
          notes={notes}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}

export default Dashboard;

