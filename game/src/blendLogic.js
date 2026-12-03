// The wordplay core: score a guess against the answer, Wordle-style.
// Two passes so repeated letters are handled fairly: greens first, then
// yellows only while the answer still has that letter unclaimed.
import { CONFIG, FEEDBACK } from './config.js';

/** Feedback for one guess: an array of CORRECT / PRESENT / ABSENT, one per letter. */
export function feedbackFor(guess, answer) {
  const g = guess.toLowerCase();
  const a = answer.toLowerCase();
  const result = new Array(g.length).fill(FEEDBACK.ABSENT);
  const remaining = {};
  for (let i = 0; i < a.length; i += 1) {
    if (g[i] === a[i]) {
      result[i] = FEEDBACK.CORRECT;
    } else {
      remaining[a[i]] = (remaining[a[i]] || 0) + 1;
    }
  }
  for (let i = 0; i < g.length; i += 1) {
    if (result[i] === FEEDBACK.CORRECT) continue;
    const letter = g[i];
    if (remaining[letter] > 0) {
      result[i] = FEEDBACK.PRESENT;
      remaining[letter] -= 1;
    }
  }
  return result;
}

/** A guess is usable when it is all letters and exactly the answer's length. */
export function isValidGuess(guess, answer) {
  return typeof guess === 'string'
    && guess.length === answer.length
    && /^[a-z]+$/.test(guess.toLowerCase());
}

/** Points for solving a round: base + bonus for guesses left + streak bonus. */
export function pointsForSolve(guessesUsed, streak) {
  const left = CONFIG.GUESSES_PER_ROUND - guessesUsed;
  return CONFIG.POINTS_CORRECT
    + left * CONFIG.POINTS_PER_GUESS_LEFT
    + streak * CONFIG.POINTS_PER_STREAK;
}

/** Best feedback seen so far for one letter, across all guesses this round.
 *  CORRECT beats PRESENT beats ABSENT, so the keyboard never downgrades. */
export function bestFeedbackForLetter(letter, guesses) {
  let best = null;
  for (const { guess, feedback } of guesses) {
    for (let i = 0; i < guess.length; i += 1) {
      if (guess[i] !== letter) continue;
      const f = feedback[i];
      if (f === FEEDBACK.CORRECT) return FEEDBACK.CORRECT;
      if (f === FEEDBACK.PRESENT) best = FEEDBACK.PRESENT;
      else if (best === null) best = FEEDBACK.ABSENT;
    }
  }
  return best;
}
