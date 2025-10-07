// src/components/BookItem.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const BookItem = ({ book }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">{book.title}</h5>
          <h6 className="card-subtitle mb-2 text-muted">{book.author}</h6>
          <p className="card-text">{book.description}</p>
          <Link to={`/book/${book.id}`} className="btn btn-primary">Baca</Link>
        </div>
      </div>
    </div>
  );
};

export default BookItem;