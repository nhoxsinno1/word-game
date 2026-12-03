// Tunables for Wordmash: one place holds every number the game balances on.
export const CONFIG = {
  ROUNDS_PER_GAME: 5,
  GUESSES_PER_ROUND: 6,
  POINTS_CORRECT: 100,
  POINTS_PER_GUESS_LEFT: 15,
  POINTS_PER_STREAK: 10,
  HINT_COST: 15,
  MAX_HINTS_PER_ROUND: 2,
  MAX_WORD_LENGTH: 12,
};

// Letter feedback states, shared by the logic, the tiles and the keyboard.
export const FEEDBACK = {
  CORRECT: 'correct', // right letter, right spot (green)
  PRESENT: 'present', // right letter, wrong spot (yellow)
  ABSENT: 'absent', // letter is not in the answer (grey)
  EMPTY: 'empty', // tile not filled yet
};
