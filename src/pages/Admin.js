import React, { useState, useEffect } from 'react';
import { bookAPI } from '../services/bookService'; // Import dari bookService Firebase

const Admin = () => {
    const [books, setBooks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadBooks();
    }, []);

    const loadBooks = async () => {
        try {
            const response = await bookAPI.getBooks();
            setBooks(response.data); // Tetap pakai .data untuk konsistensi
        } catch (error) {
            console.error('Error loading books:', error);
        } finally {
            setLoading(false);
        }
    };

    // ... rest of the code remains the same
    const handleDeleteBook = async (id) => {
        if (window.confirm('Yakin ingin menghapus buku ini?')) {
            try {
                await bookAPI.deleteBook(id);
                await loadBooks();
                alert('Buku berhasil dihapus!');
            } catch (error) {
                alert('Error menghapus buku!');
            }
        }
    };

    const handleSaveBook = async (bookData) => {
        try {
            if (editingBook) {
                await bookAPI.updateBook(editingBook.id, bookData);
            } else {
                await bookAPI.createBook(bookData);
            }
            setShowForm(false);
            setEditingBook(null);
            await loadBooks();
        } catch (error) {
            alert('Error menyimpan buku!');
        }
    };

    // ... rest of the component
};

export default Admin;