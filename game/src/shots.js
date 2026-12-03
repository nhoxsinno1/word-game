// Screenshot scenes behind ?shot=howto|play|guess|end. Each one drives the
// real game forward from a fixed seed with scripted guesses, so the frame
// is what a real game looks like and the same seed always gives it.
import { WordmashGame, SCREEN } from './game.js';
import { dealWords } from './wordList.js';

/** Play a scripted list of guesses through the real submit path. */
function playGuesses(game, guesses) {
  for (const word of guesses) {
    game.current = word;
    game.submitGuess();
    if (game.screen !== SCREEN.PLAY) break;
  }
}

/** Build the game state for one named shot, then hand it back for render. */
export function buildShotGame(shot) {
  if (shot === 'howto') {
    const game = new WordmashGame(null);
    game.reset(7);
    game.screen = SCREEN.HOWTO;
    return game;
  }
  if (shot === 'play') {
    // Round 2 of 5, word BRUNCH, two guesses in: BRANCH (five greens) then
    // BREAKS, current row half-typed — a round clearly in progress.
    const game = new WordmashGame(null);
    game.reset(11);
    game.words = dealWords(5, 11);
    game.words[1] = { word: 'brunch', a: 'breakfast', b: 'lunch', def: 'A late-morning meal that is both breakfast and lunch.' };
    game.roundIndex = 1;
    game.score = 215;
    game.streak = 1;
    game.bestStreak = 1;
    game.screen = SCREEN.PLAY;
    game.startedAt = Date.now() - 92000;
    game.startRound();
    playGuesses(game, ['branch', 'breaks']);
    game.current = 'brun';
    game.roundMessage = '';
    game.notify = () => {};
    return game;
  }
  if (shot === 'guess') {
    // Round 3 of 5, word SMOG, four guesses in with greens building up.
    const game = new WordmashGame(null);
    game.reset(23);
    game.words = dealWords(5, 23);
    game.words[2] = { word: 'smog', a: 'smoke', b: 'fog', def: 'Thick, dirty air hanging over a city.' };
    game.roundIndex = 2;
    game.score = 380;
    game.streak = 2;
    game.bestStreak = 2;
    game.screen = SCREEN.PLAY;
    game.startedAt = Date.now() - 214000;
    game.startRound();
    playGuesses(game, ['soot', 'mist', 'song', 'smug']);
    game.current = 'smo';
    game.roundMessage = '';
    game.notify = () => {};
    return game;
  }
  // 'end': a finished game — 4 of 5 solved, summary screen.
  const game = new WordmashGame(null);
  game.reset(31);
  game.score = 542;
  game.roundsWon = 4;
  game.roundIndex = 4; // HUD reads Round 5/5 behind the summary
  game.streak = 0;
  game.bestStreak = 3;
  game.screen = SCREEN.GAME_END;
  game.startedAt = Date.now() - 312000;
  game.notify = () => {};
  return game;
}
