/* portfolio.js : interactions for portfolio.html */
'use strict';

// Lets the CSS know JavaScript is running (mobile menu and animations)
document.documentElement.classList.add('js');

/* =====================================================
   1. MOBILE MENU
===================================================== */
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('#header')) setMenu(false); });

/* =====================================================
   2. SCROLL EFFECTS (active link, header border, top button)
===================================================== */
const header = document.getElementById('header');
const toTop = document.getElementById('toTop');
const sections = document.querySelectorAll('main section[id]');
const links = navLinks.querySelectorAll('a');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 10);
  toTop.classList.toggle('show', window.scrollY > 600);

  let current = 'home';
  sections.forEach(s => {
    if (s.getBoundingClientRect().top <= window.innerHeight * 0.35) current = s.id;
  });
  // At the very bottom, always highlight the last section
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';

  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

/* =====================================================
   3. REVEAL ON SCROLL
===================================================== */
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(el => observer.observe(el));
} else {
  revealItems.forEach(el => el.classList.add('visible'));
}

/* =====================================================
   4. EMPTY STATES
   Hides "Coming Soon" once you add a card to a grid.
===================================================== */
document.querySelectorAll('[data-empty-for]').forEach(box => {
  const grid = document.getElementById(box.dataset.emptyFor);
  box.hidden = grid.querySelector('article') !== null;
});

/* =====================================================
   5. TERMINAL TYPING ANIMATION
===================================================== */
const terminal = document.getElementById('terminalBody');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

async function typeTerminal() {
  const lines = Array.from(terminal.children).map(el => ({ el, text: el.textContent }));
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const cursor = document.createElement('span');
  cursor.className = 'cursor';

  lines.forEach(line => { line.el.textContent = ''; line.el.hidden = true; });

  for (const { el, text } of lines) {
    el.hidden = false;
    if (el.classList.contains('cmd')) {
      const typed = document.createTextNode('');
      el.append(typed, cursor);
      for (const char of text) { typed.data += char; await wait(55); }
      await wait(250);
    } else {
      el.textContent = text;
      await wait(300);
    }
  }
  terminal.lastElementChild.append(' ', cursor);
}
if (!reducedMotion) typeTerminal();

/* =====================================================
   6. CONTACT FORM AND COPY EMAIL
===================================================== */
const EMAIL = 'bhautik984@gmail.com';

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent(data.get('subject'));
  const body = encodeURIComponent(data.get('message') + '\n\nFrom: ' + data.get('name'));
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  document.getElementById('formNote').textContent =
    'Opening your email app. If nothing happens, email ' + EMAIL + ' directly.';
});

const copyBtn = document.getElementById('copyEmail');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyBtn.textContent = 'Email Copied ✓';
  } catch (error) {
    copyBtn.textContent = EMAIL;
  }
  setTimeout(() => { copyBtn.textContent = 'Copy Email Address'; }, 2500);
});

/* =====================================================
   7. FOOTER YEAR
===================================================== */
document.getElementById('year').textContent = new Date().getFullYear();