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
  Launcher: 'Find apps and files with the OneUI launcher.',
  Files: 'Access your files from the dock.',
  Browser: 'Launch or switch to your browser.',
  Photos: 'Keep favorite apps within reach.',
  Music: 'Control your current media session.',
  Settings: 'Customize the dock in OneUI Settings.'
};
if (status) {
  document.querySelectorAll('.demo-app').forEach(button => button.addEventListener('click', () => {
    status.textContent = descriptions[button.dataset.name];
  }));
}
const dockShot = document.querySelector('#dock-shot');
if (dockShot) {
  document.querySelectorAll('.showcase-tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.showcase-tab').forEach(item => item.classList.remove('active'));
    tab.classList.add('active');
    dockShot.style.opacity = '0';
    window.setTimeout(() => {
      dockShot.src = tab.dataset.shot;
      dockShot.alt = tab.dataset.alt;
      dockShot.style.opacity = '1';
    }, 140);
  }));
}
