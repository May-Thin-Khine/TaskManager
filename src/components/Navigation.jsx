import React from 'react';

const Navigation = ({ currentView, setCurrentView }) => {
  return (
    <nav style={{ backgroundColor: '#1f2937', padding: '1rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        {['home', 'tags', 'statistics', 'intervals', 'settings', 'about'].map(view => (
          <button
            key={view}
            onClick={() => setCurrentView(view)}
            style={{
              background: 'none',
              border: 'none',
              color: currentView === view ? '#60a5fa' : 'white',
              fontSize: '1rem',
              fontWeight: '500',
              padding: '0.5rem 1rem',
              cursor: 'pointer',
              borderBottom: currentView === view ? '2px solid #60a5fa' : 'none',
              textTransform: 'capitalize'
            }}
          >
            {view}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;