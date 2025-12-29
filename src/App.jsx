import { useState } from 'react';
import { Gamepad2, FileText, Dices } from 'lucide-react';
import CardGenerator from './components/CardGenerator';
import GameRunner from './components/GameRunner';

function App() {
  const [activeTab, setActiveTab] = useState('generator');
  const [gameSeed, setGameSeed] = useState('Classroom');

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
          
          <div className="game-seed-input" style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.1)', padding: '5px 15px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px' }}>Game Name:</span>
            <input 
              type="text" 
              value={gameSeed}
              onChange={(e) => setGameSeed(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'white', fontWeight: 'bold', outline: 'none', width: '120px' }}
              placeholder="Classroom"
            />
          </div>

          <nav className="tabs">
            <button 
              className={`tab ${activeTab === 'generator' ? 'active' : ''}`}
              onClick={() => setActiveTab('generator')}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <FileText size={18} />
              Card Generator
            </button>
            <button 
              className={`tab ${activeTab === 'runner' ? 'active' : ''}`}
              onClick={() => setActiveTab('runner')}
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
    </div>
  );
}

export default App;
