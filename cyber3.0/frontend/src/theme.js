export function applySystemTheme() {
  const storedTheme = window.localStorage.getItem('theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

  if (storedTheme === 'light') {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
  } else if (storedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
  } else if (prefersLight) {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
  } else {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
  }
}

export function listenForSystemTheme() {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
  const apply = () => {
    const storedTheme = window.localStorage.getItem('theme');
    if (storedTheme) return;
    applySystemTheme();
  };

  mediaQuery.addEventListener?.('change', apply);
  return () => mediaQuery.removeEventListener?.('change', apply);
}
