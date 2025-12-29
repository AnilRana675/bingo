import { useState } from 'react';
import { Zap, Printer, Layers } from 'lucide-react';
import { generateCards } from '../utils/cardGenerator';
import BingoCard from './BingoCard';

function CardGenerator({ gameSeed }) {
  const [startingId, setStartingId] = useState(100);
  const [cardCount, setCardCount] = useState(6);
  const [cards, setCards] = useState([]);

  const handleGenerate = () => {
    const newCards = generateCards(startingId, cardCount, gameSeed);
    setCards(newCards);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="card-generator" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Controls */}
      <div className="glass-panel controls no-print" style={{ display: 'flex', alignItems: 'flex-end', gap: '2rem', flexWrap: 'wrap' }}>
        <div className="input-group">
          <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block', fontWeight: 700, color: 'var(--text-dim)' }}>
            Starting ID
          </label>
          <input
            type="number"
            className="input-field"
            style={{ 
              background: 'rgba(0,0,0,0.3)', 
              border: '1px solid var(--glass-border)', 
              padding: '12px', 
              borderRadius: '12px',
              color: 'white',
              fontSize: '1.2rem',
              width: '150px'
            }}
            value={startingId}
            onChange={(e) => setStartingId(parseInt(e.target.value) || 100)}
            min="1"
          />
        </div>
        
        <div className="input-group">
          <label className="input-label" style={{ marginBottom: '0.5rem', display: 'block', fontWeight: 700, color: 'var(--text-dim)' }}>
            Quantity
          </label>
          <input
            type="number"
            className="input-field"
            style={{ 
              background: 'rgba(0,0,0,0.3)', 
              border: '1px solid var(--glass-border)', 
              padding: '12px', 
              borderRadius: '12px',
              color: 'white',
              fontSize: '1.2rem',
              width: '150px'
            }}
            value={cardCount}
            onChange={(e) => setCardCount(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
            min="1"
            max="100"
          />
        </div>

        <button className="btn btn-primary" onClick={handleGenerate}>
          <Zap size={20} />
          Generate
        </button>

        {cards.length > 0 && (
          <button className="btn btn-success" onClick={handlePrint}>
            <Printer size={20} />
            Print Batch
          </button>
        )}
      </div>

      {/* Cards Preview / Print Area */}
      {cards.length > 0 && (
        <div className="print-area cards-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '2rem',
          justifyItems: 'center'
        }}>
          {cards.map(card => (
            <BingoCard key={card.id} card={card} />
          ))}
        </div>
      )}

      {cards.length === 0 && (
        <div className="glass-panel" style={{ 
          textAlign: 'center', 
          padding: '6rem', 
          marginTop: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{ marginBottom: '1rem', color: 'var(--text-dim)', opacity: 0.5 }}>
            <Layers size={80} />
          </div>
          <h2 style={{ color: 'white', fontWeight: 800, fontSize: '2rem' }}>
            Card Generator
          </h2>
          <p style={{ color: 'var(--text-dim)', marginTop: '1rem', fontSize: '1.2rem', maxWidth: '400px' }}>
            Create unique, printable bingo cards for your entire class in seconds.
          </p>
        </div>
      )}
    </div>
  );
}

export default CardGenerator;
