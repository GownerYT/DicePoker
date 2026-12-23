# 🎲 Dice Poker

A simple command-line Dice Poker game built with **JavaScript (Node.js)**. Roll five dice, choose which ones to reroll, and try to beat your opponent with the best poker combination!

## Features

- Roll five dice per player.
- Interactive menus using Inquirer.js.
- Select which dice to reroll.
- ASCII dice displayed directly in the terminal.
- Automatic poker hand evaluation.
- Compare hands and determine the winner.
- Colored terminal output using Chalk.

## Requirements

- Node.js
- npm

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project folder:

```bash
cd <project-folder>
```

3. Install dependencies:

```bash
npm install
```

4. Start the game:

```bash
npm start
```

## How to Play

1. Start the game from the main menu.
2. Both the player and the enemy roll five dice.
3. Choose whether you want to reroll.
4. If you choose **Yes**, select the dice you want to reroll using the keyboard:

- Use the arrow keys to navigate.
- Press Space to select or deselect dice.
- Press Enter to confirm.

5. Your selected dice will be rolled again.
6. The game compares both hands and announces the winner.

## Poker Hand Rankings

From highest to lowest:

| Rank | Combination        |
| ---- | ------------------ |
| 1    | Five of a Kind     |
| 2    | Four of a Kind     |
| 3    | Full House         |
| 4    | Six High Straight  |
| 5    | Five High Straight |
| 6    | Three of a Kind    |
| 7    | Two Pairs          |
| 8    | One Pair           |
| 9    | Nothing            |

If both players have the same combination, the highest matching dice determine the winner. Remaining dice are used as tie-breakers.

## Technologies Used

- **JavaScript (ES Modules)**
- **Node.js**
- **Inquirer.js** – Interactive terminal menus.
- **Chalk** – Colored terminal output.
- **Figlet** – ASCII text banners.

## Project Status

This project was developed as a practice exercise to improve JavaScript skills, including asynchronous programming, modules, arrays, functions and game logic.

Have fun and good luck! 🎲
