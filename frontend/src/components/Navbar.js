import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          🌾 Agro Assist
        </Link>

        <ul className="navbar-nav">
          {isAuthenticated ? (
            <>
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li>
                <Link to="/crops">Crops</Link>
              </li>
              <li>
                <Link to="/reminders">Reminders</Link>
              </li>
              <li>
                <Link to="/ai-scanner">AI Scanner</Link>
              </li>
              {user?.role === 'admin' && (
                <li>
                  <Link to="/admin" className="admin-link">⚙️ Admin</Link>
                </li>
              )}
              <li className="user-menu">
                <span>👤 {user?.name}</span>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
