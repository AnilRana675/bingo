import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, X } from 'lucide-react';
import BingoCard from './BingoCard';

function WinnerOverlay({ result, calledNumbers, onClose }) {
  useEffect(() => {
    // Trigger fireworks animation
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      // Since particles fall down, start a bit higher than random
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  if (!result || !result.isWinner) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(15, 12, 41, 0.95)',
      backdropFilter: 'blur(10px)',
      zIndex: 9998,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      animation: 'fadeIn 0.5s ease-out'
    }}>
      <button 
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '2rem',
          right: '2rem',
          background: 'rgba(255,255,255,0.1)',
          border: 'none',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'white',
          transition: 'all 0.2s',
          zIndex: 10000
        }}
      >
        <X size={32} />
      </button>

      <div style={{
        animation: 'bounce-in 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2rem'
      }}>
        <div>
          <div style={{
            fontSize: '6rem',
            fontWeight: 900,
            background: 'linear-gradient(to right, #f8b500, #fceabb)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 30px rgba(248, 181, 0, 0.5))',
            lineHeight: 1
          }}>
            BINGO!
          </div>

          <div style={{
            fontSize: '1.5rem',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '1rem'
          }}>
            <Trophy size={32} color="#f8b500" />
            <span>Card #{result.card.id} Wins!</span>
            <Trophy size={32} color="#f8b500" />
          </div>
        </div>

        {/* Visual Card Representation */}
        <div style={{ transform: 'scale(0.9)' }}>
          <BingoCard 
            card={result.card} 
            calledNumbers={calledNumbers}
            winningPositions={result.winningPattern.positions}
          />
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '0.8rem 2rem',
          borderRadius: '20px',
          border: '1px solid rgba(255,255,255,0.2)',
          display: 'inline-block'
        }}>
          <div style={{ color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
            Winning Pattern
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#43e97b' }}>
            {result.winningPattern.name}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WinnerOverlay;
