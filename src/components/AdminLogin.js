import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!credentials.email || !credentials.password) {
      setError('Email dan password harus diisi');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const success = await onLogin(credentials);
      if (success) {
        navigate('/admin'); // Redirect to admin dashboard after successful login
      } else {
        setError('Login gagal. Periksa email dan password Anda.');
      }
    } catch (err) {
      setError('Terjadi kesalahan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>🔐 Admin Login</h2>
        <p className="login-subtitle">Masuk untuk mengelola katalog buku</p>
        
        {error && (
          <div className="error-message" style={{
            background: 'rgba(231, 76, 60, 0.1)',
            color: '#e74c3c',
            padding: '0.75rem',
            borderRadius: '8px',
            marginBottom: '1rem',
            border: '1px solid #e74c3c'
          }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              required
              placeholder="Bina@gmail.com"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              placeholder="Masukkan password"
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
            style={{width: '100%', marginTop: '1rem'}}
          >
            {loading ? (
              <>
                <span>Loading...</span>
                <div style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid transparent',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginLeft: '8px'
                }}></div>
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>

        {/* Demo credentials info */}
        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          background: 'rgba(52, 152, 219, 0.1)',
          borderRadius: '8px',
          fontSize: '0.9rem',
          color: '#2c3e50'
        }}>
          <strong>Demo Credentials:</strong><br/>
          Email: Bina@gmail.com<br/>
          Password: Bina123
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;