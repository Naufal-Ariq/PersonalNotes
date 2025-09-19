import React from 'react';
import { useNavigate } from 'react-router-dom';
import NoteInput from '../components/NoteInput';

function AddNotePage({ onAddNote }) {
  const navigate = useNavigate();

  const onAddNoteHandler = (note) => {
    onAddNote(note);
    navigate('/');
  };

  return (
    <section>
      <NoteInput onAddNote={onAddNoteHandler} />
    </section>
  );
}

export default AddNotePage;
