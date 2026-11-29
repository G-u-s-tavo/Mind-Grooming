const navToggle = document.querySelector('.mobile-nav-toggle');
const nav = document.querySelector('.site-nav');
if (navToggle && nav) navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('is-open', !expanded);
});
document.querySelectorAll('.site-nav a').forEach(link => link.addEventListener('click', () => {
  nav?.classList.remove('is-open'); navToggle?.setAttribute('aria-expanded', 'false');
}));
const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
