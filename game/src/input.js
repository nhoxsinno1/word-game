// Keyboard input: the physical keyboard and the on-screen keyboard feed the
// same three actions (type a letter, erase one, submit the word), so the
// game plays the same either way.
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

export function bindInput({ onLetter, onBackspace, onEnter, keyboardElement }) {
  function handleKey(key) {
    const lower = key.toLowerCase();
    if (LETTERS.includes(lower) && lower.length === 1) onLetter(lower);
    else if (key === 'Backspace') onBackspace();
    else if (key === 'Enter') onEnter();
  }

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    // Let the player type in no text field: the game owns every key.
    if (LETTERS.includes(event.key.toLowerCase()) || event.key === 'Backspace' || event.key === 'Enter') {
      event.preventDefault();
      handleKey(event.key);
    }
  });

  if (keyboardElement) {
    keyboardElement.addEventListener('click', (event) => {
      const button = event.target.closest('[data-key]');
      if (!button) return;
      handleKey(button.dataset.key);
    });
  }
}
