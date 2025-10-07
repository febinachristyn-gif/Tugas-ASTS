// src/components/BookList.jsx
import React from 'react';
import BookItem from './BookItem';

const BookList = ({ books }) => {
  return (
    <div className="row">
      {books.map(book => (
        <BookItem key={book.id} book={book} />
      ))}
    </div>
  );
};

export default BookList;