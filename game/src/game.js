// The game itself: state machine for one 5-round game of Wordmash.
// Screens: 'howto' (title + rules) -> 'play' -> 'roundEnd' -> ... -> 'gameEnd'.
import { CONFIG } from './config.js';
import { dealWords } from './wordList.js';
import { feedbackFor, isValidGuess, pointsForSolve } from './blendLogic.js';
import { sound } from './audio.js';

export const SCREEN = {
  HOWTO: 'howto',
  PLAY: 'play',
  ROUND_END: 'roundEnd',
  GAME_END: 'gameEnd',
};

export class WordmashGame {
  constructor(onChange) {
    this.onChange = onChange; // called after every state change, so render runs
    this.reset();
  }

  reset(seed = (Date.now() % 2147483647)) {
    this.seed = seed;
    this.words = dealWords(CONFIG.ROUNDS_PER_GAME, seed);
    this.roundIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.roundsWon = 0;
    this.screen = SCREEN.HOWTO;
    this.startedAt = null;
    this.roundStartedAt = null;
    this.startRound();
  }

  get round() { return this.words[this.roundIndex]; }
  get answer() { return this.round.word; }
  get guessesLeft() { return CONFIG.GUESSES_PER_ROUND - this.guesses.length; }

  startRound() {
    this.guesses = []; // [{ guess, feedback }]
    this.current = '';
    this.hintsUsed = 0;
    this.revealed = new Set(); // positions the hint opened
    this.roundMessage = '';
    this.roundWon = false;
    this.roundStartedAt = Date.now();
    this.notify();
  }

  startGame() {
    this.screen = SCREEN.PLAY;
    this.startedAt = Date.now();
    this.notify();
  }

  showHowTo() {
    this.screen = SCREEN.HOWTO;
    this.notify();
  }

  typeLetter(letter) {
    if (this.screen !== SCREEN.PLAY) return;
    if (this.current.length >= this.answer.length) return;
    this.current += letter;
    sound.key();
    this.notify();
  }

  eraseLetter() {
    if (this.screen !== SCREEN.PLAY) return;
    this.current = this.current.slice(0, -1);
    sound.key();
    this.notify();
  }

  submitGuess() {
    if (this.screen !== SCREEN.PLAY) return;
    if (!isValidGuess(this.current, this.answer)) {
      this.roundMessage = `Type ${this.answer.length} letters first.`;
      this.notify();
      return;
    }
    const guess = this.current.toLowerCase();
    const feedback = feedbackFor(guess, this.answer);
    this.guesses.push({ guess, feedback });
    this.current = '';
    sound.flip();
    if (guess === this.answer) {
      this.solveRound();
    } else if (this.guesses.length >= CONFIG.GUESSES_PER_ROUND) {
      this.failRound();
    } else {
      this.roundMessage = '';
      this.notify();
    }
  }

  solveRound() {
    this.roundWon = true;
    this.roundsWon += 1;
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    const earned = pointsForSolve(this.guesses.length, this.streak)
      - this.hintsUsed * CONFIG.HINT_COST;
    this.score = Math.max(0, this.score + earned);
    this.roundPoints = earned;
    this.screen = SCREEN.ROUND_END;
    sound.correct();
    this.notify();
  }

  failRound() {
    this.roundWon = false;
    this.streak = 0;
    this.roundPoints = 0;
    this.screen = SCREEN.ROUND_END;
    sound.wrong();
    this.notify();
  }

  useHint() {
    if (this.screen !== SCREEN.PLAY) return;
    if (this.hintsUsed >= CONFIG.MAX_HINTS_PER_ROUND) {
      this.roundMessage = 'No hints left this round.';
      this.notify();
      return;
    }
    // Reveal the leftmost unrevealed position that no guess has greened yet.
    for (let i = 0; i < this.answer.length; i += 1) {
      const greened = this.guesses.some((g) => g.feedback[i] === 'correct');
      if (!greened && !this.revealed.has(i)) {
        this.revealed.add(i);
        this.hintsUsed += 1; // the −15 pts is charged when the round is solved
        this.roundMessage = `Hint: letter ${i + 1} is “${this.answer[i].toUpperCase()}” (−${CONFIG.HINT_COST} pts).`;
        sound.hint();
        this.notify();
        return;
      }
    }
    this.roundMessage = 'Every letter is already revealed.';
    this.notify();
  }

  skipRound() {
    if (this.screen !== SCREEN.PLAY) return;
    this.roundWon = false;
    this.streak = 0;
    this.roundPoints = 0;
    this.screen = SCREEN.ROUND_END;
    sound.wrong();
    this.notify();
  }

  nextRound() {
    if (this.roundIndex + 1 >= CONFIG.ROUNDS_PER_GAME) {
      this.screen = SCREEN.GAME_END;
      sound.roundEnd();
      this.notify();
      return;
    }
    this.roundIndex += 1;
    this.screen = SCREEN.PLAY;
    this.startRound();
  }

  playAgain() {
    this.reset();
    this.screen = SCREEN.PLAY;
    this.startedAt = Date.now();
    this.notify();
  }

  elapsedSeconds() {
    if (!this.startedAt) return 0;
    return Math.floor((Date.now() - this.startedAt) / 1000);
  }

  notify() {
    if (this.onChange) this.onChange(this);
  }
}
