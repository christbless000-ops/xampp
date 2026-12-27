(() => {
  const button = document.getElementById('mgdcb-theme-picker');
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  const storageKey = 'mgdcb.theme';
  const modes = ['rainbow', 'dark', 'light'];
  const labels = {
    rainbow: 'Rainbow',
    dark: 'Dark',
    light: 'Light'
  };

  const normalizeMode = (value) => modes.includes(value) ? value : 'rainbow';

  const applyMode = (value) => {
    const mode = normalizeMode(value);
    document.body.classList.remove('theme-rainbow', 'theme-dark', 'theme-light');
    document.body.classList.add(`theme-${mode}`);
    button.textContent = labels[mode];
    button.setAttribute('aria-label', `Color theme: ${labels[mode]}. Click to switch.`);
    button.title = `Color theme: ${labels[mode]}. Click to switch.`;
    return mode;
  };

  let currentMode = 'rainbow';
  try {
    currentMode = normalizeMode(window.localStorage.getItem(storageKey));
  } catch (error) {
    console.warn('Could not read the saved color theme; using Rainbow.', error);
  }

  currentMode = applyMode(currentMode);
  button.addEventListener('click', () => {
    const nextMode = modes[(modes.indexOf(currentMode) + 1) % modes.length];
    currentMode = applyMode(nextMode);
    try {
      window.localStorage.setItem(storageKey, currentMode);
    } catch (error) {
      console.warn('Could not save the color theme preference.', error);
    }
  });
})();
