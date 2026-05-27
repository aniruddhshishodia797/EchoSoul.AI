import React from 'react';

function CustomMenuIcon({ onClick }) {
  return (
    <button 
      onClick={onClick}
      style={{
        background: 'rgba(255, 255, 255, 0.05)', // Halki frosted glass feel
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '50%', // Ekdum gol button
        width: '45px',
        height: '45px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '5px', // Dono lines ke beech ka gap
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
      }}
    >
      {/* Top Badi Line */}
      <span style={{
        width: '20px',
        height: '2px',
        backgroundColor: '#ffffff',
        borderRadius: '2px',
        display: 'block'
      }}></span>
      
      {/* Bottom Chhoti Line */}
      <span style={{
        width: '14px', // Yeh line thodi choti hai
        height: '2px',
        backgroundColor: '#ffffff',
        borderRadius: '2px',
        display: 'block',
        alignSelf: 'center' // Center mein align rahegi
      }}></span>
    </button>
  );
}

export default CustomMenuIcon;