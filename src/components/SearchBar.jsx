import React from 'react';

function SearchBar({ keyword, onKeywordChange }) {
  return (
    <input
      type="text"
      placeholder="Cari berdasarkan judul..."
      value={keyword}
      onChange={(e) => onKeywordChange(e.target.value)}
      className="search-bar"
    />
  );
}

export default SearchBar;