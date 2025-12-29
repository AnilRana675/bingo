import seedrandom from 'seedrandom';

/**
 * Seeded Random Number Generator using seedrandom library
 * Provides deterministic random numbers based on seed (Game Name + Card ID)
 */
export function createSeededRng(seed) {
  return new seedrandom(seed);
}

/**
 * Fisher-Yates shuffle using provided RNG
 */
function shuffle(array, rng) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Generate numbers for a column within a range
 * @param {number} min - Minimum value (inclusive)
 * @param {number} max - Maximum value (inclusive)
 * @param {number} count - How many numbers to pick
 * @param {Function} rng - Seeded random function
 */
function getColumnNumbers(min, max, count, rng) {
  const pool = Array.from({ length: max - min + 1 }, (_, i) => i + min);
  const shuffled = shuffle(pool, rng);
  return shuffled.slice(0, count).sort((a, b) => a - b);
}

/**
 * Generate a complete Bingo card
 * @param {number} id - Unique card ID
 * @param {string} gameSeed - Game seed/name (default: 'Classroom')
 * @returns {Object} Card object with id and columns B, I, N, G, O
 */
export function generateCard(id, gameSeed = 'Classroom') {
  // Combine Game Seed + Card ID for unique deterministic seed
  const uniqueSeed = `${gameSeed}-${id}`;
  const rng = createSeededRng(uniqueSeed);
  
  return {
    id,
    B: getColumnNumbers(1, 15, 5, rng),
    I: getColumnNumbers(16, 30, 5, rng),
    N: getColumnNumbers(31, 45, 4, rng), // 4 numbers + FREE space in middle
    G: getColumnNumbers(46, 60, 5, rng),
    O: getColumnNumbers(61, 75, 5, rng),
  };
}

/**
 * Generate multiple unique cards
 * Skips IDs that produce duplicate card signatures to ensure batch uniqueness
 * @param {number} startId - Starting card ID
 * @param {number} count - Number of cards to generate
 * @param {string} gameSeed - Game seed/name
 * @returns {Array} Array of card objects
 */
export function generateCards(startId, count, gameSeed = 'Classroom') {
  const cards = [];
  const signatures = new Set();
  let currentId = startId;

  // Safety break to prevent infinite loops if we somehow run out of unique cards (unlikely)
  const MAX_ATTEMPTS = count * 100;
  let attempts = 0;

  while (cards.length < count && attempts < MAX_ATTEMPTS) {
    const card = generateCard(currentId, gameSeed);
    const signature = createCardSignature(card);

    if (!signatures.has(signature)) {
      signatures.add(signature);
      cards.push(card);
    }
    
    currentId++;
    attempts++;
  }

  return cards;
}

/**
 * Create a unique signature for a card to detect duplicates
 * @param {Object} card - The bingo card object
 * @returns {string} Unique string representation
 */
function createCardSignature(card) {
  return `${card.B.join(',')}|${card.I.join(',')}|${card.N.join(',')}|${card.G.join(',')}|${card.O.join(',')}`;
}

/**
 * Get the letter for a bingo number (B=1-15, I=16-30, etc.)
 * @param {number} num - The bingo number
 * @returns {string} The corresponding letter
 */
export function getLetterForNumber(num) {
  if (num >= 1 && num <= 15) return 'B';
  if (num >= 16 && num <= 30) return 'I';
  if (num >= 31 && num <= 45) return 'N';
  if (num >= 46 && num <= 60) return 'G';
  if (num >= 61 && num <= 75) return 'O';
  return '';
}

/**
 * Format number with letter prefix (e.g., "B-4", "G-52")
 * @param {number} num - The bingo number
 * @returns {string} Formatted string
 */
export function formatBingoNumber(num) {
  return `${getLetterForNumber(num)}-${num}`;
}
