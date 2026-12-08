const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// animated wave background; skipped for reduced motion or if the CDN scripts failed
if (!calm && window.VANTA) {
  VANTA.WAVES({ el: '#bg', color: 0x0c1a24, shininess: 25, waveHeight: 14, waveSpeed: 0.6, zoom: 0.9, mouseControls: false, touchControls: false, gyroControls: false });
}

// typewriter tagline; the full text is already in the HTML, so no-JS and reduced motion still read it
const typed = document.getElementById('typed');
if (!calm && typed) {
  const text = typed.textContent;
  typed.textContent = '';
  let i = 0;
  const tick = () => { typed.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 45); };
  setTimeout(tick, 400);
}

// project filters + "show more"
const LIMIT = 6;
const cards = [...document.querySelectorAll('#project-grid .project')];
const buttons = [...document.querySelectorAll('.filters button')];
const more = document.getElementById('show-more');
let filter = 'all';
let expanded = false;

function render() {
  const matches = cards.filter(c => filter === 'all' || c.dataset.tags.split(' ').includes(filter));
  cards.forEach(c => { c.hidden = true; });
  matches.forEach((c, i) => { c.hidden = !expanded && i >= LIMIT; });
  more.hidden = matches.length <= LIMIT;
  more.textContent = expanded ? 'Show less' : `Show more (${matches.length - LIMIT})`;
}

buttons.forEach(b => b.addEventListener('click', () => {
  filter = b.dataset.filter;
  buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  expanded = false;
  render();
}));
more.addEventListener('click', () => { expanded = !expanded; render(); });
render();
