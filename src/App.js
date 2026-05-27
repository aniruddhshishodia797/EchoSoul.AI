import React, { useState } from 'react';
import MainLayout from './components/MainLayout';
import CustomMenuIcon from './components/CustomMenuIcon';
import SidebarMenu from './components/SidebarMenu';
import AudioOrb from './components/AudioOrb';
import InputBar from './components/InputBar';

function App() {
  // Sidebar open/close karne ki state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Default fallback status (Jarvis mode active)
  const [selectedPersona, setSelectedPersona] = useState(null);

  return (
    <MainLayout>
      {/* Top Header Row */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        padding: '20px', 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        zIndex: 50 
      }}>
        {/* Hamara 2-lines wala icon */}
        <CustomMenuIcon onClick={() => setIsMenuOpen(true)} />
        
        {/* Dynamic Header Text (Fallback Jarvis Mode Indicator) */}
        <span style={{ 
          marginLeft: '20px', 
          fontSize: '16px', 
          fontWeight: '500', 
          letterSpacing: '0.5px',
          color: selectedPersona ? '#00f2fe' : '#ffffff'
        }}>
          {selectedPersona ? `Your ${selectedPersona} is ready...` : 'Welcome Aniruddh (Jarvis Mode)'}
        </span>
      </div>

      {/* Slide-in Sidebar Panel */}
      <SidebarMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Center Main Area (Luminous Audio Orb) */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center' 
      }}>
        <AudioOrb isPlaying={false} />
      </div>

      {/* Bottom Floating Capsule Input Bar */}
      <InputBar />
    </MainLayout>
  );
}

export default App;