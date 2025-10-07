import React, { useState, useEffect } from 'react';
import { getBooks } from '../services/bookService';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    console.log('BookList: useEffect dipanggil');
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      console.log('BookList: Memuat buku...');
      setError('');
      const booksData = await getBooks();
      console.log('BookList: Data buku diterima', booksData);
      setBooks(booksData);
    } catch (error) {
      console.error('BookList: Error loading books:', error);
      setError('Gagal memuat data buku. Silakan refresh halaman.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    console.log('BookList: Dalam keadaan loading');
    return (
      <div className="loading-container">
        <div className="loading">📚 Memuat buku...</div>
      </div>
    );
  }

  if (error) {
    console.log('BookList: Menampilkan error', error);
    return (
      <div className="error-message">
        {error}
      </div>
    );
  }

  console.log('BookList: Render buku', books);
  return (
    <div className="book-list">
      <div className="section-header">
        <h2>📖 Koleksi Buku Kami</h2>
        <p>Temukan berbagai buku menarik dalam koleksi kami</p>
      </div>

      {books.length === 0 ? (
        <div className="empty-state">
          <p>📝 Belum ada buku dalam koleksi...</p>
          <p>Silakan login sebagai admin untuk menambahkan buku pertama!</p>
        </div>
      ) : (
        <div className="books-grid">
          {books.map(book => (
            <div key={book.id} className="book-card">
              <div className="book-image">
                {book.cover_image ? (
                  <img src={book.cover_image} alt={book.title} />
                ) : (
                  <div className="no-image">📚</div>
                )}
              </div>
              
              <div className="book-info">
                <h3>{book.title}</h3>
                
                <div className="book-meta">
                  <p>
                    <strong>✍️ Penulis:</strong>
                    <span>{book.author}</span>
                  </p>
                  <p>
                    <strong>🏢 Penerbit:</strong>
                    <span>{book.publisher}</span>
                  </p>
                  <p>
                    <strong>📅 Tahun:</strong>
                    <span>{book.year}</span>
                  </p>
                  {book.isbn && (
                    <p>
                      <strong>🔢 ISBN:</strong>
                      <span>{book.isbn}</span>
                    </p>
                  )}
                </div>

                {book.description && (
                  <p className="description">
                    "{book.description}"
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;