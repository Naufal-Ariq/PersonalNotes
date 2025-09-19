import React from 'react';
import { useSearchParams } from 'react-router-dom';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';

function ArchivePage({ allNotes }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  const changeSearchParams = (newKeyword) => {
    setSearchParams({ keyword: newKeyword });
  };

  const archivedNotes = allNotes.filter(
    (note) =>
      note.archived &&
      note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section className="archives-page">
      <h2>Catatan Arsip</h2>
      <SearchBar keyword={keyword} onKeywordChange={changeSearchParams} />
      <NoteList notes={archivedNotes} />
    </section>
  );
}

export default ArchivePage;