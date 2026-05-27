import React from 'react';

function InputBar({ onSendMessage }) {
  return (
    <div style={{
      width: '100%',
      maxWidth: '600px',
      margin: '0 auto',
      padding: '20px',
      position: 'fixed',
      bottom: '10px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 10
    }}>
      {/* Capsule Body */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.04)', // Frosted dark vibe
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '30px', // Perfect Capsule shape
        padding: '6px 15px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(10px)'
      }}>
        {/* Text Input */}
        <input 
          type="text" 
          placeholder="Talk to EchoSoul..." 
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            color: '#ffffff',
            fontSize: '15px',
            outline: 'none',
            padding: '10px 5px'
          }}
        />

        {/* Mic Button */}
        <button style={{
          background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
          border: 'none',
          borderRadius: '50%',
          width: '38px',
          height: '38px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          boxShadow: '0 0 15px rgba(0, 242, 254, 0.4)',
          transition: 'all 0.2s ease'
        }}>
          {/* Simple Mic Icon (SVG) */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
            <path d="M19 10v1a7 7 0 0 1-14 0v-1"></path>
            <line x1="12" x2="12" y1="19" y2="22"></line>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default InputBar;