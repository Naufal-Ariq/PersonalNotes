import React, { useState } from 'react';
import { FiCheck } from 'react-icons/fi';

function NoteInput({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const titleCharLimit = 50;

  const onTitleChangeHandler = (event) => {
    if (event.target.value.length <= titleCharLimit) {
      setTitle(event.target.value);
    }
  };

  const onBodyInputHandler = (event) => {
    setBody(event.target.innerHTML);
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    onAddNote({ title, body });
  };

  return (
    <form className="add-new-page__input" onSubmit={onSubmitHandler}>
      <p className="add-new-page__title__char-limit">
        Sisa karakter: {titleCharLimit - title.length}
      </p>
      <input
        className="add-new-page__input__title"
        type="text"
        placeholder="Judul catatan..."
        value={title}
        onChange={onTitleChangeHandler}
      />
      <div
        className="add-new-page__input__body"
        contentEditable
        data-placeholder="Isi catatan..."
        onInput={onBodyInputHandler}
      />
      <div className="add-new-page__action">
        <button className="action" type="submit" title="Simpan">
          <FiCheck strokeWidth={2.5} />
        </button>
      </div>
    </form>
  );
}

export default NoteInput;
