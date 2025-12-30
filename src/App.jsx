import { useState, useEffect } from 'react';
import { Gamepad2, FileText, Dices, Volume2, VolumeX } from 'lucide-react';
import CardGenerator from './components/CardGenerator';
import GameRunner from './components/GameRunner';
import { setMuted, getMuted, playClick } from './utils/sounds';

function App() {
  const [activeTab, setActiveTab] = useState('generator');
  const [gameSeed, setGameSeed] = useState('Classroom');
  const [isMuted, setIsMuted] = useState(() => {
    const saved = localStorage.getItem('bingo-muted');
    return saved === 'true';
  });

  // Sync mute state with sound utility
  useEffect(() => {
    setMuted(isMuted);
    localStorage.setItem('bingo-muted', isMuted);
  }, [isMuted]);

  const toggleMute = () => {
    if (!isMuted) {
      // Play click before muting
      playClick();
    }
    setIsMuted(!isMuted);
    if (isMuted) {
      // Play click after unmuting
      setTimeout(() => playClick(), 50);
    }
  };

  const handleTabChange = (tab) => {
    playClick();
    setActiveTab(tab);
  };

  return (
    <div className="app">
      {/* Ambient Background Mesh */}
      <div className="ambient-mesh">
        <div className="mesh-blob blob-1"></div>
        <div className="mesh-blob blob-2"></div>
        <div className="mesh-blob blob-3"></div>
      </div>

      <div className="main">
        {/* Header */}
        <header className="header no-print">
          <div className="logo">
            <span className="logo-icon">
              <Gamepad2 size={32} />
            </span>
            <span>Classroom Bingo</span>
          </div>

          <nav className="tabs">
            <button 
              className={`tab ${activeTab === 'generator' ? 'active' : ''}`}
              onClick={() => handleTabChange('generator')}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <FileText size={18} />
              Card Generator
            </button>
            <button 
              className={`tab ${activeTab === 'runner' ? 'active' : ''}`}
              onClick={() => handleTabChange('runner')}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Dices size={18} />
              Game Runner
            </button>
          </nav>
        </header>

        {/* Content Area */}
        {activeTab === 'generator' ? (
          <CardGenerator gameSeed={gameSeed} />
        ) : (
          <GameRunner gameSeed={gameSeed} />
        )}
      </div>

      {/* Floating Mute Toggle - Bottom Right */}
      <button 
        className="mute-toggle floating no-print"
        onClick={toggleMute}
        title={isMuted ? 'Unmute sounds' : 'Mute sounds'}
      >
        {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
      </button>
    </div>
  );
}

export default App;

