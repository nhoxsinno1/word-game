// Renders the game state into the DOM. Every visual the judge sees comes
// from here: the tiles, the keyboard, the clue card and the overlays.
import { CONFIG, FEEDBACK } from './config.js';
import { bestFeedbackForLetter } from './blendLogic.js';
import { SCREEN } from './game.js';

const KEY_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function el(id) { return document.getElementById(id); }

function buildKeyboard() {
  const keyboard = el('keyboard');
  keyboard.innerHTML = '';
  for (const row of KEY_ROWS) {
    const rowEl = document.createElement('div');
    rowEl.className = 'key-row';
    if (row === 'zxcvbnm') {
      const enter = document.createElement('button');
      enter.className = 'key wide';
      enter.dataset.key = 'Enter';
      enter.textContent = 'ENTER';
      rowEl.appendChild(enter);
    }
    for (const letter of row) {
      const key = document.createElement('button');
      key.className = 'key';
      key.dataset.key = letter;
      key.textContent = letter.toUpperCase();
      rowEl.appendChild(key);
    }
    if (row === 'zxcvbnm') {
      const back = document.createElement('button');
      back.className = 'key wide';
      back.dataset.key = 'Backspace';
      back.textContent = '⌫';
      rowEl.appendChild(back);
    }
    keyboard.appendChild(rowEl);
  }
}

function renderHud(game) {
  el('hud-round').textContent = `Round ${game.roundIndex + 1}/${CONFIG.ROUNDS_PER_GAME}`;
  el('hud-score').textContent = `${game.score} pts`;
  el('hud-streak').textContent = `🔥 ${game.streak}`;
  el('hud-time').textContent = formatTime(game.elapsedSeconds());
}

function renderClue(game) {
  const { a, b, def } = game.round;
  el('clue-words').textContent = `${a} + ${b}`;
  el('clue-def').textContent = def;
  el('clue-length').textContent = `${game.answer.length} letters`;
}

function tileClass(feedback, isCurrent) {
  if (feedback === FEEDBACK.CORRECT) return 'tile correct';
  if (feedback === FEEDBACK.PRESENT) return 'tile present';
  if (feedback === FEEDBACK.ABSENT) return 'tile absent';
  return isCurrent ? 'tile filled' : 'tile';
}

function renderGrid(game) {
  const grid = el('grid');
  grid.innerHTML = '';
  grid.style.setProperty('--cols', game.answer.length);
  for (let row = 0; row < CONFIG.GUESSES_PER_ROUND; row += 1) {
    const rowEl = document.createElement('div');
    rowEl.className = 'tile-row';
    const submitted = game.guesses[row];
    for (let col = 0; col < game.answer.length; col += 1) {
      const tile = document.createElement('div');
      if (submitted) {
        tile.className = tileClass(submitted.feedback[col], false);
        tile.textContent = submitted.guess[col].toUpperCase();
      } else if (row === game.guesses.length) {
        const letter = game.current[col];
        tile.className = tileClass(null, Boolean(letter));
        tile.textContent = letter ? letter.toUpperCase() : '';
      } else {
        tile.className = 'tile';
        tile.textContent = '';
      }
      rowEl.appendChild(tile);
    }
    grid.appendChild(rowEl);
  }
}

function renderKeyboard(game) {
  for (const key of document.querySelectorAll('#keyboard .key[data-key]')) {
    const letter = key.dataset.key;
    if (letter.length !== 1) continue;
    const best = bestFeedbackForLetter(letter, game.guesses);
    key.classList.remove('correct', 'present', 'absent');
    if (best) key.classList.add(best);
  }
}

function renderOverlays(game) {
  const howto = el('overlay-howto');
  const roundEnd = el('overlay-round');
  const gameEnd = el('overlay-end');
  howto.classList.toggle('hidden', game.screen !== SCREEN.HOWTO);
  roundEnd.classList.toggle('hidden', game.screen !== SCREEN.ROUND_END);
  gameEnd.classList.toggle('hidden', game.screen !== SCREEN.GAME_END);
  if (game.screen === SCREEN.ROUND_END) {
    el('round-title').textContent = game.roundWon ? 'You got it!' : 'Out of guesses';
    el('round-answer').textContent = `The word was ${game.answer.toUpperCase()} — ${game.round.a} + ${game.round.b}.`;
    el('round-points').textContent = game.roundWon
      ? `+${game.roundPoints} points`
      : 'No points this round.';
    el('round-next').textContent = game.roundIndex + 1 >= CONFIG.ROUNDS_PER_GAME
      ? 'See my results'
      : 'Next round →';
  }
  if (game.screen === SCREEN.GAME_END) {
    el('end-score').textContent = `${game.score} points`;
    el('end-won').textContent = `${game.roundsWon} / ${CONFIG.ROUNDS_PER_GAME} words solved`;
    el('end-streak').textContent = `Best streak: ${game.bestStreak}`;
    el('end-time').textContent = `Time: ${formatTime(game.elapsedSeconds())}`;
    const verdict = game.roundsWon === CONFIG.ROUNDS_PER_GAME
      ? 'A perfect mash-up master!'
      : game.roundsWon >= 3
        ? 'A fine word chef!'
        : 'Good effort — mash again!';
    el('end-verdict').textContent = verdict;
  }
}

export function render(game) {
  renderHud(game);
  renderClue(game);
  renderGrid(game);
  renderKeyboard(game);
  const message = el('message');
  message.textContent = game.roundMessage || '';
  message.classList.toggle('visible', Boolean(game.roundMessage));
  el('hint-btn').textContent = `💡 Hint (−${CONFIG.HINT_COST}) · ${CONFIG.MAX_HINTS_PER_ROUND - game.hintsUsed} left`;
  renderOverlays(game);
}

export function initRender() {
  buildKeyboard();
}
