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
const descriptions = {
  Launcher: 'Find apps and files with the DesktopUI launcher.',
  Files: 'Access your files from the dock.',
  Browser: 'Launch or switch to your browser.',
  Photos: 'Keep favorite apps within reach.',
  Music: 'Control your current media session.',
  Settings: 'Customize the dock in DesktopUI Settings.'
};
if (status) {
  document.querySelectorAll('.demo-app').forEach(button => button.addEventListener('click', () => {
    status.textContent = descriptions[button.dataset.name];
  }));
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
