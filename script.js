'use strict';
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
if (toggle && nav) {
  toggle.hidden = false;
  document.documentElement.classList.add('js');
  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false); toggle.focus();
    }
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  window.matchMedia('(min-width: 1001px)').addEventListener('change', () => setOpen(false));
}
// Native details/summary elements provide keyboard-accessible FAQ disclosure.
// Open linked FAQ items, including links arriving from other pages.
function revealLinkedQuestion() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = document.getElementById(id);
  if (target && target.tagName === 'DETAILS') target.open = true;
}
revealLinkedQuestion();
window.addEventListener('hashchange', revealLinkedQuestion);
