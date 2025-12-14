import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Clock, PlayCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const { user } = useAuth();
  const USER_ID = user?.user_id || user?.id || 1;

  useEffect(() => {
    api.getHistory(USER_ID).then(setHistory);
  }, [USER_ID]);

  return (
    <div className="container" style={{ paddingTop: '100px' }}>
      <h1 style={{ marginBottom: '30px', fontSize: '2rem' }}>My Watch History</h1>
      
      {history.length === 0 ? (
        <p style={{ color: '#888' }}>You haven't watched anything yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {history.map((item) => (
            <div key={item.history_id} style={{ 
              display: 'flex', 
              gap: '20px', 
              background: '#1f1f1f', 
              padding: '15px', 
              borderRadius: '8px',
              alignItems: 'center'
            }}>
              <img 
                src={item.cover_image_url} 
                alt={item.title} 
                style={{ width: '120px', borderRadius: '4px', objectFit: 'cover', aspectRatio: '16/9' }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{item.title}</h3>
                <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
                   Watched on: {new Date(item.watched_at).toLocaleDateString()} at {new Date(item.watched_at).toLocaleTimeString()}
                </p>
              </div>
              <button style={{ background: 'transparent', color: 'var(--accent-color)' }}>
                <PlayCircle size={32} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
