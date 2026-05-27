import React from 'react';

function AudioOrb({ isPlaying }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '300px',
      width: '300px',
      position: 'relative'
    }}>
      {/* Outer Glowing Layer */}
      <div style={{
        position: 'absolute',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,242,254,0.4) 0%, rgba(127,0,255,0.1) 70%, transparent 100%)',
        filter: 'blur(20px)',
        transform: isPlaying ? 'scale(1.15)' : 'scale(1)',
        transition: 'transform 0.5s ease-in-out'
      }}></div>

      {/* Core Interactive Orb */}
      <div style={{
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
        boxShadow: '0 0 40px rgba(0, 242, 254, 0.7), 0 0 80px rgba(127, 0, 255, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
      }}>
        {/* Inner Wave Pattern */}
        <div style={{
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          border: '2px dashed rgba(255, 255, 255, 0.6)',
          opacity: '0.8'
        }}></div>
      </div>
    </div>
  );
}

export default AudioOrb;