const themeButton = document.querySelector('#theme-toggle');
function syncThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('yh-theme', theme); } catch {}
  syncThemeButton();
});
syncThemeButton();
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
let scrollScheduled = false;
function updateNavigation() {
  const top = document.querySelector('.site-header').getBoundingClientRect().height + 80;
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= top) active = section;
  }
  const pageHeight = document.documentElement.scrollHeight;
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= pageHeight - 2) {
    active = sections.at(-1);
  }
  navLinks.forEach(link => {
    const selected = link.getAttribute('href') === `#${active.id}`;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
  });
  scrollScheduled = false;
}
window.addEventListener('scroll', () => { if (!scrollScheduled) { scrollScheduled = true; requestAnimationFrame(updateNavigation); } }, {passive: true});
window.addEventListener('resize', updateNavigation);
updateNavigation();
const dialog = document.querySelector('#figure-dialog');
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  const image = document.querySelector('#figure-full');
  image.src = button.dataset.image;
  image.alt = button.querySelector('img').alt;
  document.querySelector('#figure-caption').textContent = button.dataset.caption;
  dialog.showModal();
}));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
