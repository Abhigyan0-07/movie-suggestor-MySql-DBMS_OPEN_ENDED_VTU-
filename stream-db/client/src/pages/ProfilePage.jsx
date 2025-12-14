import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="container" style={{ paddingTop: '100px', color: 'white' }}>
        <h2>You need to sign in to view your profile.</h2>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#141414', minHeight: '100vh', color: 'white' }}>
      <div className="container" style={{ paddingTop: '120px', maxWidth: '900px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Profiles & Settings</h1>
        <p style={{ color: '#b3b3b3', marginBottom: '40px' }}>
          Manage your StreamDB experience just like Netflix profiles.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div style={{ background: '#1f1f1f', padding: '24px', borderRadius: '10px', border: '1px solid #2f2f2f' }}>
            <h3 style={{ marginBottom: '12px' }}>Primary Profile</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #e50914, #b20710)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.8rem',
                fontWeight: '700'
              }}>
                {user.username?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{user.username || 'Member'}</div>
                <div style={{ color: '#8c8c8c', fontSize: '0.95rem' }}>{user.email}</div>
              </div>
            </div>
            <button style={{
              marginTop: '20px',
              padding: '10px 16px',
              background: '#303030',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Manage Profiles
            </button>
          </div>

          <div style={{ background: '#1f1f1f', padding: '24px', borderRadius: '10px', border: '1px solid #2f2f2f' }}>
            <h3 style={{ marginBottom: '12px' }}>Plan & Settings</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#b3b3b3', display: 'grid', gap: '10px' }}>
              <li>Language: English</li>
              <li>Playback settings: Auto</li>
              <li>Content rating: All maturity levels</li>
              <li>Downloads: Enabled</li>
            </ul>
            <button style={{
              marginTop: '20px',
              padding: '10px 16px',
              background: '#303030',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Account Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

