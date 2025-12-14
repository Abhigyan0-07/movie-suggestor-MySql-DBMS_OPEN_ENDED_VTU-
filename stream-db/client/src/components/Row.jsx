import React from 'react';
import { motion } from 'framer-motion';

const FALLBACK_IMAGE = 'https://via.placeholder.com/500x300?text=StreamDB';

const Row = ({ title, data, onWatch }) => {
  if (!data || data.length === 0) return null;

  const handleImgError = (e) => {
    if (e.target.dataset.fallbackApplied) return;
    e.target.dataset.fallbackApplied = 'true';
    e.target.src = FALLBACK_IMAGE;
  };

  return (
    <div style={{ marginBottom: '40px', paddingLeft: '40px' }}>
      <h2 style={{ 
        fontSize: '1.5rem', 
        fontWeight: '600', 
        marginBottom: '10px',
        color: '#e5e5e5'
      }}>
        {title}
      </h2>
      
      <div className="row-posters" style={{ 
        display: 'flex', 
        overflowY: 'hidden', 
        overflowX: 'scroll', 
        padding: '20px 0 20px 0',
        gap: '10px',
        scrollbarWidth: 'none' /* Firefox */
      }}>
        {data.map(item => (
          <motion.div 
            key={item.content_id}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.2 }}
            style={{ 
              minWidth: '200px', 
              cursor: 'pointer',
              position: 'relative'
            }}
            onClick={() => onWatch(item.content_id)}
          >
            <img 
              src={item.cover_image_url} 
              alt={item.title} 
              onError={handleImgError}
              style={{ 
                width: '100%', 
                borderRadius: '4px', 
                objectFit: 'cover', 
                height: '300px'
              }} 
            />
          </motion.div>
        ))}
      </div>
      <style>{`
        .row-posters::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default Row;
