document.documentElement.classList.add('js');
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
  const replacement = button.dataset.mode === 'replacement';
  document.querySelectorAll('[data-mode]').forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  document.querySelector('.mode-stage').classList.toggle('replacement', replacement);
  document.querySelector('#mode-title').textContent = replacement ? 'Make a little more room.' : 'The best of both worlds.';
  document.querySelector('#mode-description').textContent = replacement ? 'Replace the native taskbar with a reversible mode. Press Ctrl + Windows to toggle the launcher.' : 'Use CleanDock alongside your native Windows taskbar.';
}));
document.querySelector('#play').addEventListener('click', event => {
  const paused = document.querySelector('.desktop').classList.toggle('paused');
  event.currentTarget.textContent = paused ? '▶' : 'Ⅱ';
  event.currentTarget.setAttribute('aria-pressed', String(paused));
  event.currentTarget.setAttribute('aria-label', paused ? 'Resume illustrative animation' : 'Pause illustrative animation');
  document.querySelector('#track-status').textContent = paused ? 'Taking a moment' : 'Now playing';
});
