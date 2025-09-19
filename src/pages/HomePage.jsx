import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import { getActiveNotes } from '../utils/local-data';

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  const changeSearchParams = (newKeyword) => {
    setSearchParams({ keyword: newKeyword });
  };
  
  const activeNotes = getActiveNotes().filter(
    (note) => note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section className="homepage">
      <h2>Catatan Aktif</h2>
      <SearchBar keyword={keyword} onKeywordChange={changeSearchParams} />
      <NoteList notes={activeNotes} />
      <div className="homepage__action">
        <Link to="/notes/new">+</Link>
      </div>
    </section>
  );
}

export default HomePage;
