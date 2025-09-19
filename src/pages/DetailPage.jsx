import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import parse from 'html-react-parser';
import ActionButtons from '../components/ActionButtons';

function DetailPage({ notes, onDelete, onArchive }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = Array.isArray(notes) ? notes.find((note) => note.id === id) : null;

  if (!note) {
    return <p>Catatan tidak ditemukan atau sedang dimuat...</p>;
  }

  const onDeleteHandler = () => {
    onDelete(note.id);
    navigate('/');
  };

  const onArchiveHandler = () => {
    onArchive(note.id);
    navigate('/');
  };

  return (
    <section>
      <h3 className="detail-page__title">{note.title}</h3>
      <p className="detail-page__createdAt">{new Date(note.createdAt).toLocaleDateString()}</p>
      <div className="detail-page__body">{parse(note.body)}</div>
      <ActionButtons
        isArchived={note.archived}
        onDelete={onDeleteHandler}
        onArchive={onArchiveHandler}
      />
    </section>
  );
}

export default DetailPage;