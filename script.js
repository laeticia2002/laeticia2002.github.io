// ===== Changement de langue DE / FR =====
const html = document.documentElement;
const langBtn = document.getElementById('langBtn');

function setLang(lang) {
  html.lang = lang;
  langBtn.textContent = lang === 'de' ? 'FR' : 'DE';
  localStorage.setItem('lang', lang);
}
setLang(localStorage.getItem('lang') || 'de');
langBtn.addEventListener('click', () => setLang(html.lang === 'de' ? 'fr' : 'de'));

// ===== Menu mobile =====
const navLinks = document.getElementById('navLinks');
document.getElementById('menuBtn').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== Animation à l'apparition des éléments =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== Année du pied de page =====
document.getElementById('year').textContent = new Date().getFullYear();
