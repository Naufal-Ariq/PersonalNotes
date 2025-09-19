import React from 'react';
import { FiArchive, FiCheckSquare, FiTrash2 } from 'react-icons/fi';

function ActionButtons({ isArchived, onDelete, onArchive }) {
  return (
    <div className="detail-page__action">
      <button className="action" onClick={onArchive} title={isArchived ? 'Aktifkan' : 'Arsipkan'}>
        {isArchived ? <FiCheckSquare /> : <FiArchive />}
      </button>
      <button className="action" onClick={onDelete} title="Hapus">
        <FiTrash2 />
      </button>
    </div>
  );
}

export default ActionButtons;
