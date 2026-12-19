document.documentElement.classList.add('js');
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
document.querySelector('#play').addEventListener('click', event => {
  const paused = document.querySelector('.desktop').classList.toggle('paused');
  event.currentTarget.textContent = paused ? '▶' : 'Ⅱ';
  event.currentTarget.setAttribute('aria-pressed', String(paused));
  event.currentTarget.setAttribute('aria-label', paused ? 'Resume illustrative animation' : 'Pause illustrative animation');
  document.querySelector('#track-status').textContent = paused ? 'Taking a moment' : 'Now playing';
});
