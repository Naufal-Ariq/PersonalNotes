import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import {
  getAllNotes,
  addNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from './utils/local-data.js';
import HomePage from './pages/HomePage';
import ArchivePage from './pages/ArchivePage';
import AddNotePage from './pages/AddNotePage';
import DetailPage from './pages/DetailPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const [notes, setNotes] = useState(getAllNotes());

  const onAddNoteHandler = ({ title, body }) => {
    addNote({ title, body });
    setNotes(getAllNotes());
  };

  const onDeleteHandler = (id) => {
    deleteNote(id);
    setNotes(getAllNotes());
  };

  const onArchiveHandler = (id) => {
    const noteToToggle = notes.find((note) => note.id === id);
    if (noteToToggle) {
      if (noteToToggle.archived) {
        unarchiveNote(id);
      } else {
        archiveNote(id);
      }
      setNotes(getAllNotes());
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>Aplikasi Catatan</h1>
        <nav className="navigation">
          <ul>
            <li><Link to="/">Beranda</Link></li>
            <li><Link to="/archives">Arsip</Link></li>
          </ul>
        </nav>
      </header>
      <main>
        {/* Bagian ini tetap sama, karena logika sudah di-handle di atas */}
        <Routes>
          <Route path="/" element={<HomePage allNotes={notes} />} />
          <Route path="/archives" element={<ArchivePage allNotes={notes} />} />
          <Route path="/notes/new" element={<AddNotePage onAddNote={onAddNoteHandler} />} />
          <Route path="/notes/:id" element={<DetailPage notes={notes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;