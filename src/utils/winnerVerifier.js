import { generateCard } from './cardGenerator';

/**
 * Convert a card to a 5x5 grid for pattern checking
 * Returns array of arrays: grid[row][col]
 */
function cardToGrid(card) {
  const columns = ['B', 'I', 'N', 'G', 'O'];
  const grid = [];
  
  for (let row = 0; row < 5; row++) {
    const gridRow = [];
    for (let col = 0; col < 5; col++) {
      const letter = columns[col];
      if (letter === 'N' && row === 2) {
        // FREE space in center
        gridRow.push('FREE');
      } else if (letter === 'N') {
        // N column has 4 numbers, skip index 2 (center)
        const nIndex = row < 2 ? row : row - 1;
        gridRow.push(card[letter][nIndex]);
      } else {
        gridRow.push(card[letter][row]);
      }
    }
    grid.push(gridRow);
  }
  
  return grid;
}

/**
 * Check if all positions in a pattern are marked
 * @param {Array} grid - 5x5 card grid
 * @param {Set} calledNumbers - Set of called numbers
 * @param {Array} positions - Array of [row, col] positions to check
 */
function isPatternComplete(grid, calledNumbers, positions) {
  return positions.every(([row, col]) => {
    const cell = grid[row][col];
    return cell === 'FREE' || calledNumbers.has(cell);
  });
}

/**
 * Get all winning patterns
 */
function getWinningPatterns() {
  const patterns = [];
  
  // 5 Rows
  for (let row = 0; row < 5; row++) {
    patterns.push({
      name: `Row ${row + 1}`,
      positions: [[row, 0], [row, 1], [row, 2], [row, 3], [row, 4]]
    });
  }
  
  // 5 Columns
  for (let col = 0; col < 5; col++) {
    patterns.push({
      name: `Column ${['B', 'I', 'N', 'G', 'O'][col]}`,
      positions: [[0, col], [1, col], [2, col], [3, col], [4, col]]
    });
  }
  
  // 2 Diagonals
  patterns.push({
    name: 'Diagonal (↘)',
    positions: [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]]
  });
  patterns.push({
    name: 'Diagonal (↙)',
    positions: [[0, 4], [1, 3], [2, 2], [3, 1], [4, 0]]
  });
  
  return patterns;
}

/**
 * Verify if a card is a winner
 * @param {number} cardId - The card ID to verify
 * @param {Array} calledNumbers - Array of numbers that have been called
 * @returns {Object} Result object with isWinner, winningPattern, and grid
 */
export function verifyWinner(cardId, calledNumbers, gameSeed = 'Classroom') {
  const card = generateCard(cardId, gameSeed);
  const grid = cardToGrid(card);
  const calledSet = new Set(calledNumbers);
  const patterns = getWinningPatterns();
  
  for (const pattern of patterns) {
    if (isPatternComplete(grid, calledSet, pattern.positions)) {
      return {
        isWinner: true,
        winningPattern: pattern,
        grid,
        card
      };
    }
  }
  
  return {
    isWinner: false,
    winningPattern: null,
    grid,
    card
  };
}

/**
 * Mark which cells are called on a grid
 * @param {Array} grid - 5x5 card grid
 * @param {Set} calledNumbers - Set of called numbers
 * @returns {Array} 5x5 boolean grid of marked cells
 */
export function getMarkedCells(grid, calledNumbers) {
  const calledSet = new Set(calledNumbers);
  return grid.map(row => 
    row.map(cell => cell === 'FREE' || calledSet.has(cell))
  );
}
