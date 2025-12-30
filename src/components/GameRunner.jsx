import { useState, useCallback, useEffect, useRef } from 'react';
import { Dices, RotateCcw, CheckCircle, XCircle, Trophy } from 'lucide-react';
import { formatBingoNumber } from '../utils/cardGenerator';
import { verifyWinner } from '../utils/winnerVerifier';
import { playCountdownTick, playNumberCalled, playWinner, playInvalid, playClick } from '../utils/sounds';
import Confetti from './Confetti';
import BingoCard from './BingoCard';
import WinnerOverlay from './WinnerOverlay';

function GameRunner({ gameSeed }) {
  const [calledNumbers, setCalledNumbers] = useState([]);
  const [currentNumber, setCurrentNumber] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [cardIdInput, setCardIdInput] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [screenShake, setScreenShake] = useState(false);
  
  // Get all available numbers (1-75 not yet called)
  const availableNumbers = Array.from({ length: 75 }, (_, i) => i + 1)
    .filter(n => !calledNumbers.includes(n));

  // Call next number with dramatic countdown
  const callNextNumber = useCallback(() => {
    if (availableNumbers.length === 0 || isAnimating) return;
    
    setIsAnimating(true);
    setVerificationResult(null);
    
    // Countdown sequence: 3, 2, 1
    let count = 3;
    setCountdown(count);
    playCountdownTick(); // Play tick for initial 3
    
    const countdownInterval = setInterval(() => {
      count--;
      if (count > 0) {
        setCountdown(count);
        playCountdownTick(); // Play tick for each count
      } else {
        clearInterval(countdownInterval);
        setCountdown(null);
        
        // Pick random number
        const randomIndex = Math.floor(Math.random() * availableNumbers.length);
        const number = availableNumbers[randomIndex];
        
        setCurrentNumber(number);
        setCalledNumbers(prev => [...prev, number]);
        playNumberCalled(); // Play ding when number revealed
        
        // End animation after bounce
        setTimeout(() => setIsAnimating(false), 800);
      }
    }, 400);
  }, [availableNumbers, isAnimating]);

  const [confirmReset, setConfirmReset] = useState(false);

  // Reset game
  const resetGame = () => {
    if (confirmReset) {
      setCalledNumbers([]);
      setCurrentNumber(null);
      setCountdown(null);
      setIsAnimating(false);
      setVerificationResult(null);
      setCardIdInput('');
      setConfirmReset(false);
    } else {
      setConfirmReset(true);
      // Auto-cancel confirmation after 3 seconds
      setTimeout(() => setConfirmReset(false), 3000);
    }
  };

  // Verify winner
  const handleVerify = () => {
    const cardId = parseInt(cardIdInput);
    if (isNaN(cardId)) return;
    
    const result = verifyWinner(cardId, calledNumbers, gameSeed);
    setVerificationResult(result);
    
    if (result.isWinner) {
      playWinner(); // Play celebration
      // Use the new overlay instead of simple confetti
      // setShowConfetti(true); 
      setScreenShake(true);
      setTimeout(() => setScreenShake(false), 500);
    } else {
      playInvalid(); // Play buzzer for no win
    }
  };

  // Get last 5 called numbers (excluding current)
  const history = calledNumbers.slice(-6, -1).reverse();

  return (
    <div className={`game-runner ${screenShake ? 'screen-shake' : ''}`}>
      {/* New Winner Overlay */}
      {verificationResult && verificationResult.isWinner && (
        <WinnerOverlay 
          result={verificationResult} 
          calledNumbers={calledNumbers}
          onClose={() => setVerificationResult(null)} 
        />
      )}

      <Confetti active={showConfetti} onComplete={() => setShowConfetti(false)} />
      
      {/* Main Display Area */}
      <div className="main-display glass-panel">
        <div className="current-number-container">
          <div className="current-label">Current Call</div>
          
          {countdown !== null ? (
            <div className="countdown" key={countdown}>
              {countdown}
            </div>
          ) : currentNumber ? (
            <div className="current-number bounce-in" key={currentNumber}>
              {formatBingoNumber(currentNumber)}
            </div>
          ) : (
            <div className="waiting-text" style={{ fontSize: '2rem', color: 'var(--text-dim)', fontWeight: 800 }}>
              READY TO PLAY
            </div>
          )}
        </div>

        {/* Call History Pills */}
        {history.length > 0 && (
          <div className="call-history">
            {history.map(num => (
              <div key={num} className="history-item">
                {formatBingoNumber(num)}
              </div>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}>
          <button 
            className="btn btn-primary btn-large"
            onClick={() => { playClick(); callNextNumber(); }}
            disabled={availableNumbers.length === 0 || isAnimating}
          >
            <Dices size={28} />
            {isAnimating ? 'Rolling...' : 'Call Next'}
          </button>
          
          <button 
            className={`btn btn-large ${confirmReset ? 'btn-danger' : 'btn-secondary'}`}
            onClick={() => { playClick(); resetGame(); }}
            style={{ minWidth: '160px', transition: 'all 0.3s' }}
          >
            <RotateCcw size={28} />
            {confirmReset ? 'Confirm?' : 'Reset'}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div className="sidebar-panel">
        {/* Winner Verification */}
        <div className="glass-panel verifier-section">
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Verify Winner
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
              type="number"
              className="verifier-input"
              placeholder="Card ID #"
              value={cardIdInput}
              onChange={(e) => setCardIdInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
            />
            <button className="btn btn-success" onClick={() => { playClick(); handleVerify(); }}>
              <CheckCircle size={20} />
              Verify Card
            </button>
          </div>
          
          {verificationResult && !verificationResult.isWinner && (
            <div className="verification-result not-winner" style={{ marginTop: '1rem' }}>
              <div style={{ color: '#ff2d95', fontWeight: 900, fontSize: '1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <XCircle size={48} />
                <div>No Win Yet</div>
              </div>
            </div>
          )}
        </div>

        {/* Ball Grid */}
        <div className="glass-panel" style={{ flex: 1 }}>
          <h4 style={{ marginBottom: '1rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            Tracking Board ({calledNumbers.length}/75)
          </h4>
          <div className="ball-grid">
            {Array.from({ length: 75 }, (_, i) => i + 1).map(num => (
              <div 
                key={num}
                className={`ball ${calledNumbers.includes(num) ? 'called' : ''}`}
              >
                {num}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameRunner;
