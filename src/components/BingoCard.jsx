import { useMemo } from 'react';

/**
 * BingoCard Component
 * Renders a single bingo card with proper column layout
 */
function BingoCard({ card, calledNumbers = [], winningPositions = [] }) {
  const letters = ['B', 'I', 'N', 'G', 'O'];
  
  // Build a 5x5 grid from the card data
  const grid = useMemo(() => {
    const result = [];
    for (let row = 0; row < 5; row++) {
      const gridRow = [];
      for (let col = 0; col < 5; col++) {
        const letter = letters[col];
        if (letter === 'N' && row === 2) {
          gridRow.push('FREE');
        } else if (letter === 'N') {
          const nIndex = row < 2 ? row : row - 1;
          gridRow.push(card[letter][nIndex]);
        } else {
          gridRow.push(card[letter][row]);
        }
      }
      result.push(gridRow);
    }
    return result;
  }, [card]);

  const calledSet = useMemo(() => new Set(calledNumbers), [calledNumbers]);
  
  const winningSet = useMemo(() => {
    const set = new Set();
    winningPositions.forEach(([r, c]) => set.add(`${r}-${c}`));
    return set;
  }, [winningPositions]);

  return (
    <div className="bingo-card">
      <div className="card-header">
        <span className="card-id">#{card.id}</span>
      </div>
      
      {/* BINGO header */}
      <div className="bingo-header">
        {letters.map(letter => (
          <div key={letter} className={`bingo-letter ${letter}`}>
            {letter}
          </div>
        ))}
      </div>
      
      {/* Number grid */}
      <div className="bingo-grid">
        {grid.map((row, rowIndex) => 
          row.map((cell, colIndex) => {
            const isFree = cell === 'FREE';
            const isMarked = isFree || calledSet.has(cell);
            const isWinning = winningSet.has(`${rowIndex}-${colIndex}`);
            
            return (
              <div 
                key={`${rowIndex}-${colIndex}`}
                className={`bingo-cell ${isFree ? 'free' : ''} ${isMarked ? 'marked' : ''} ${isWinning ? 'winning' : ''}`}
              >
                {isFree ? 'FREE' : cell}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default BingoCard;
