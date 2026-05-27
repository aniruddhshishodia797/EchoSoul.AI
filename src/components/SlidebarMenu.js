import React from 'react';

function SidebarMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      width: '280px',
      background: 'rgba(15, 15, 15, 0.75)', // Dark Frosted glass background
      backdropFilter: 'blur(20px)',
      borderRight: '1px solid rgba(255, 255, 255, 0.08)',
      zIndex: 100,
      padding: '25px 20px',
      boxShadow: '10px 0 30px rgba(0,0,0,0.7)',
      display: 'flex',
      flexDirection: 'column',
      gap: '30px'
    }}>
      {/* Menu Header with Close Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '1px', margin: 0 }}>EchoSoul Library</h2>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer', fontSize: '18px' }}>✕</button>
      </div>

      {/* Characters List Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <p style={{ color: '#666', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 5px 0' }}>Family Members</p>
        <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', cursor: 'pointer' }}>❤️ Mother AI</div>
        <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', cursor: 'pointer' }}>💼 Father AI</div>
        <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', cursor: 'pointer' }}>⚡ Brother AI</div>
      </div>

      {/* Groups Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '10px' }}>
        <p style={{ color: '#666', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 5px 0' }}>Groups</p>
        <div style={{ padding: '12px', background: 'rgba(0,242,254,0.05)', border: '1px dashed rgba(0,242,254,0.2)', borderRadius: '12px', cursor: 'pointer', color: '#00f2fe' }}>🏠 Ghar Wale Chat</div>
      </div>
    </div>
  );
}

export default SidebarMenu;