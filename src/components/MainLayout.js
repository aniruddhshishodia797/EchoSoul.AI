import React from 'react';

function MainLayout({ children }) {
  return (
    <div style={{
      backgroundColor: '#050505', // Pitch-black background
      color: '#ffffff',
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      fontFamily: 'sans-serif'
    }}>
      {children}
    </div>
  );
}

export default MainLayout;