const panel = document.querySelector('#toc-panel');
const links = [...document.querySelectorAll('#toc-links a')];
const headings = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
const narrow = matchMedia('(max-width: 860px)');
let frame = 0;
function highlight() {
  frame = 0;
  if (!headings.length) return;
  let current = headings[0];
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top <= 145) current = heading;
    else break;
  }
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) current = headings.at(-1);
  links.forEach(link => {
    const active = link.hash === '#' + current.id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(highlight);
}
if (panel) {
  panel.open = !narrow.matches;
  narrow.addEventListener('change', () => { panel.open = !narrow.matches; schedule(); });
  links.forEach(link => link.addEventListener('click', () => { if (narrow.matches) panel.open = false; schedule(); }));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('hashchange', schedule);
  highlight();
}
