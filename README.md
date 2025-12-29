# Classroom Bingo 🎮

A modern, print-first Bingo application designed for classrooms. Features a **Card Generator** for printing unique batches of cards and a **Game Runner** for playing and verifying winners on the big screen.

![Classroom Bingo Demo](https://github.com/user-attachments/assets/placeholder-image-url)

## ✨ Features

### 📄 Card Generator

- **Batch Generation:** Create 1-100 cards instantly.
- **Print-Optimized:** perfectly aligned for A4 printing (2 cards per page).
- **Robust Deduplication:** Ensures every card in a batch is unique.
- **Deterministic Seeds:** Uses a "Game Name" (Seed) to generate reproducible cards.

### 🎲 Game Runner

- **Immersive UI:** "Electric Arcade" theme with ambient animations and 3D buttons.
- **Big Screen Ready:** Massive, glowing current number display.
- **Visual Tracking:** Sidebar grid shows all called numbers.
- **Safe Reset:** 2-step confirmation prevents accidental game resets.

### 🛡️ Anti-Cheat Verification

- **Instant Verification:** Type a student's Card ID to verify a win.
- **No Database Needed:** Re-generates the exact card using the Game Name + Card ID.
- **Visual Proof:** Displays the winning card with the **winning pattern highlighted in gold**.
- **Celebration Mode:** Full-screen fireworks and "BINGO!" animation for winners.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/AnilRana675/bingo.git
   cd bingo
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

## 📖 How to Use

### 1. Prepare the Game

- Go to the **Card Generator** tab.
- Enter a **Game Name** (e.g., "MathClass1").
- Set the **Starting ID** (e.g., 100) and **Quantity**.
- Click **Generate** and then **Print Batch**.
- Hand out the printed cards to students.

### 2. Play the Game

- Switch to the **Game Runner** tab.
- Ensure the **Game Name** matches what you printed.
- Click **Call Next** to reveal numbers.
- The game board tracks called numbers automatically.

### 3. Verify a Winner

- When a student calls "BINGO!", ask for their **Card ID**.
- Enter the ID in the "Verify Winner" box and click **Verify**.
- If valid, the screen will explode with fireworks and show their winning card!

## 🛠️ Tech Stack

- **React** (Vite)
- **Canvas Confetti** - For particle effects
- **Seedrandom** - For deterministic RNG
- **Lucide React** - For icons
- **CSS Modules** - For "Electric Arcade" styling

## 📄 License

MIT
