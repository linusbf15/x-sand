const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('x-sand-theme');

if (savedTheme) {
  root.dataset.theme = savedTheme;
}

toggle?.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = nextTheme;
  localStorage.setItem('x-sand-theme', nextTheme);
});

document.querySelectorAll('.year').forEach((element) => {
  element.textContent = new Date().getFullYear();
});
