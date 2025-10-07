import React, { useState, useEffect } from 'react';
import api from '../services/api';

const BookForm = ({ book, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        publisher: '',
        year: new Date().getFullYear(),
        isbn: '',
        description: '',
        cover_image: ''
    });

    useEffect(() => {
        if (book) {
            setFormData(book);
        }
    }, [book]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (book) {
                // Update book
                await api.put(`/books/${book.id}`, formData);
            } else {
                // Create new book
                await api.post('/books', formData);
            }
            onSave();
        } catch (error) {
            alert('Error saving book!');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="book-form">
            <h3>{book ? 'Edit Book' : 'Add New Book'}</h3>
            
            <input
                type="text"
                name="title"
                placeholder="Title"
                value={formData.title}
                onChange={handleChange}
                required
            />
            
            <input
                type="text"
                name="author"
                placeholder="Author"
                value={formData.author}
                onChange={handleChange}
                required
            />
            
            <input
                type="text"
                name="publisher"
                placeholder="Publisher"
                value={formData.publisher}
                onChange={handleChange}
                required
            />
            
            <input
                type="number"
                name="year"
                placeholder="Year"
                value={formData.year}
                onChange={handleChange}
                required
            />
            
            <button type="submit">Save</button>
            <button type="button" onClick={onCancel}>Cancel</button>
        </form>
    );
};

export default BookForm;