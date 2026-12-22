document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });
}
const status = document.querySelector('#demo-status');
if (status) {
  const hint = status.textContent;
  for (const button of document.querySelectorAll('.demo-app')) {
    button.style.setProperty('--x', button.dataset.center);
    const show = () => { status.textContent = button.getAttribute('aria-label'); };
    const reset = () => { status.textContent = hint; };
    button.addEventListener('pointerenter', show);
    button.addEventListener('focus', show);
    button.addEventListener('click', show);
    button.addEventListener('pointerleave', reset);
    button.addEventListener('blur', reset);
  }
}
const captures = document.querySelectorAll('.capture');
const controls = document.querySelectorAll('.showcase-controls button');
function showCapture(index) {
  captures.forEach((capture, i) => {
    capture.hidden = i !== index;
    controls[i].setAttribute('aria-pressed', String(i === index));
  });
}
controls.forEach((button, index) => button.addEventListener('click', () => showCapture(index)));
