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

const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Åbn menu' : 'Luk menu');
  mobileNav?.classList.toggle('open', !isOpen);
});

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Åbn menu');
    mobileNav.classList.remove('open');
  });
});

document.querySelectorAll('.year').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const indexYear = document.querySelector('#year');
if (indexYear) {
  indexYear.textContent = new Date().getFullYear();
}
