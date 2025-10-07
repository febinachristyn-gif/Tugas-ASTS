import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import BookList from './components/BookList';
import Login from './components/Login';
import AdminDashboard from './pages/Admin';
import './App.css';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        setIsAuthenticated(!!token);
    }, []);

    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        setIsAuthenticated(false);
    };

    return (
        <Router>
            <div className="App">
                <nav>
                    <h1>Book Catalog</h1>
                    {isAuthenticated && (
                        <button onClick={handleLogout}>Logout</button>
                    )}
                </nav>

                <Routes>
                    <Route path="/" element={<BookList />} />
                    <Route 
                        path="/login" 
                        element={
                            !isAuthenticated ? 
                            <Login onLogin={handleLogin} /> : 
                            <Navigate to="/admin" />
                        } 
                    />
                    <Route 
                        path="/admin" 
                        element={
                            isAuthenticated ? 
                            <AdminDashboard /> : 
                            <Navigate to="/login" />
                        } 
                    />
                </Routes>
            </div>
        </Router>
    );
}

export default App;