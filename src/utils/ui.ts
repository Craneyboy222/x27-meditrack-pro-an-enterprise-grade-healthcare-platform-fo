export function themeSwitcher(theme: 'light' | 'dark') {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

export function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    themeSwitcher(savedTheme as 'light' | 'dark');
  }
}