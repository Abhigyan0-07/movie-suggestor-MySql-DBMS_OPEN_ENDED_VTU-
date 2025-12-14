import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Film, Clock, ChevronDown, LogOut, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  const isActive = (path) => location.pathname === path;

  const linkStyle = (path) => ({
    color: isActive(path) ? '#ffffff' : '#b3b3b3',
    fontWeight: isActive(path) ? 'bold' : 'normal',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.9rem',
    transition: 'color 0.2s'
  });

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      height: '68px',
      backgroundColor: 'var(--nav-bg)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      borderBottom: '1px solid #333'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Film /> StreamDB
        </Link>
        
        <div style={{ display: 'flex', gap: '30px' }}>
          <Link to="/" style={linkStyle('/')}>Home</Link>
          <Link to="/history" style={linkStyle('/history')}> <Clock size={16}/> History</Link>
        </div>

        {user ? (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowMenu((prev) => !prev)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '6px',
                background: 'linear-gradient(135deg, #e50914, #b20710)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700'
              }}>
                {user.username?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase()}
              </div>
              <span>{user.username || 'Profile'}</span>
              <ChevronDown size={16} />
            </button>
            {showMenu && (
              <div style={{
                position: 'absolute',
                right: 0,
                marginTop: '10px',
                background: '#1f1f1f',
                border: '1px solid #333',
                borderRadius: '6px',
                minWidth: '200px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
                zIndex: 200
              }}>
                <Link to="/profile" style={menuItemStyle}>
                  <UserCircle size={18} /> Profile
                </Link>
                <Link to="/history" style={menuItemStyle}>
                  <Clock size={18} /> Watch History
                </Link>
                <button
                  onClick={() => {
                    logout();
                    navigate('/signup');
                    setShowMenu(false);
                  }}
                  style={{ ...menuItemStyle, width: '100%', textAlign: 'left', border: 'none', background: 'transparent' }}
                >
                  <LogOut size={18} /> Sign out
                </button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link to="/signup" style={{ 
              backgroundColor: '#e50914', 
              color: 'white', 
              padding: '7px 17px', 
              borderRadius: '3px', 
              fontWeight: '500', 
              fontSize: '0.9rem' 
            }}>
              Sign In
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

const menuItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '12px 14px',
  color: '#e5e5e5',
  textDecoration: 'none',
  width: '100%',
  background: 'transparent'
};

export default Navbar;
