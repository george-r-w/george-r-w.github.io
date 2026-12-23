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

document.getElementById('message-open').addEventListener('click', () => document.getElementById('message').showModal());
