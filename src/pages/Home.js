// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Untuk sementara, kita hardcode dulu. Nanti akan diganti dengan data dari Firestore.
  const popularBooks = []; // kita akan fetch data dari Firestore

  return (
    <div>
      {/* Banner */}
      <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h1>Novel Favoritmu</h1>
              <p>Jelajahi koleksi novel terbaik dari penulis Indonesia dan internasional</p>
              <Link to="/catalog" className="btn btn-light me-2">Jelajahi Koleksi</Link>
              <Link to="/catalog" className="btn btn-outline-light">Lihat Terlaris</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Novel Terpopuler */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Novel Terpopuler</h2>
          <div className="row">
            {popularBooks.length > 0 ? (
              popularBooks.map(book => (
                <div key={book.id} className="col-md-4 mb-3">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">{book.title}</h5>
                      <p className="card-text">{book.author}</p>
                      <Link to={`/book/${book.id}`} className="btn btn-primary">Baca</Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center">Tidak ada novel terpopuler.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;