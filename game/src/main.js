// Bootstrap: wire the game to the page. A ?shot= name builds a fixed
// screenshot scene instead of a fresh game; otherwise a normal game starts
// on the how-to screen.
import { WordmashGame } from './game.js';
import { bindInput } from './input.js';
import { initRender, render } from './render.js';
import { buildShotGame } from './shots.js';
import { sound } from './audio.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

initRender();

const game = shot ? buildShotGame(shot) : new WordmashGame(null);
if (!shot) game.onChange = () => render(game);
render(game);
if (!shot) setInterval(() => render(game), 1000); // keep the timer ticking

// Debug handle for play-testing: the page's own test script reads the
// current answer through it. It changes nothing the player sees.
window.__wordmash = game;

bindInput({
  onLetter: (letter) => game.typeLetter(letter),
  onBackspace: () => game.eraseLetter(),
  onEnter: () => game.submitGuess(),
  keyboardElement: document.getElementById('keyboard'),
});

document.getElementById('start-btn').addEventListener('click', () => game.startGame());
document.getElementById('hint-btn').addEventListener('click', () => game.useHint());
document.getElementById('skip-btn').addEventListener('click', () => game.skipRound());
document.getElementById('howto-btn').addEventListener('click', () => game.showHowTo());
document.getElementById('round-next').addEventListener('click', () => game.nextRound());
document.getElementById('again-btn').addEventListener('click', () => game.playAgain());
document.getElementById('sound-btn').addEventListener('click', (event) => {
  const muted = sound.toggleMute();
  event.currentTarget.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
});
