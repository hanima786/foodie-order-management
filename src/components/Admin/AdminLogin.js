import React, { useState } from 'react';
import { X, Lock, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const AdminLogin = ({ isOpen, onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      onLoginSuccess();
      onClose();
      setEmail('');
      setPassword('');
      setError('');
    } else {
      setError('Invalid credentials. Use admin@foodie.com / admin123');
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .panel {
          position: relative;
          background: white;
          border-radius: 0.5rem;
          max-width: 400px;
          width: 100%;
          padding: 2rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 1.5rem;
        }
        .title {
          font-size: 1.5rem;
          font-weight: bold;
          color: #111827;
        }
        .close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          padding: 0.3rem;
          border-radius: 9999px;
          border: none;
          background: #f3f4f6;
          cursor: pointer;
          transition: background 0.2s;
        }
        .close-btn:hover {
          background: #e5e7eb;
        }
        .form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .label {
          font-size: 0.875rem;
          font-weight: 500;
          color: #374151;
          margin-bottom: 0.25rem;
        }
        .input-container {
          position: relative;
        }
        .icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
        }
        .input {
          width: 90%;
          padding: 0.75rem 1rem;
          padding-left: 2.5rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
        }
        .input:focus {
          outline: none;
          border-color: #fb923c;
          box-shadow: 0 0 0 2px rgba(251, 146, 60, 0.3);
        }
        .alert-error {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          font-size: 0.875rem;
        }
        .alert-info {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          color: #2563eb;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          font-size: 0.875rem;
        }
        .submit-btn {
          width: 100%;
          background: #f97316;
          color: white;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          font-size: 1rem;
          transition: background 0.2s;
        }
        .submit-btn:hover {
          background: #ea580c;
        }
      `}</style>

      <div className="overlay">
        <div className="panel">
          <button onClick={onClose} className="close-btn" title="Cancel Login">
            <X size={20} />
          </button>
          <div className="header">
            <h2 className="title">Admin Login</h2>
          </div>

          <form onSubmit={handleSubmit} className="form">
            <div>
              <label className="label">Email</label>
              <div className="input-container">
                <User className="icon" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="admin@foodie.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="input-container">
                <Lock className="icon" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  placeholder="admin123"
                  required
                />
              </div>
            </div>

            {error && <div className="alert-error">{error}</div>}

            {/* <div className="alert-info">
              <p><strong>Demo Credentials:</strong></p>
              <p>Email: admin@foodie.com</p>
              <p>Password: admin123</p>
            </div> */}

            <button type="submit" className="submit-btn">Login</button>
          </form>
        </div>
      </div>
    </>
  );
};
