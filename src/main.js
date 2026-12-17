import './styles/tokens.css';
import './styles/base.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { renderNav, initNavBehavior } from './sections/nav.js';
import { renderTunnel } from './sections/tunnel.js';
import { renderCocina } from './sections/cocina.js';
import { renderMetodo } from './sections/metodo.js';
import { renderCatalogo } from './sections/catalogo.js';
import { renderFooter } from './sections/footer.js';

import { createTunnelScene } from './motion/cena.js';
import { initTunnelTimeline } from './motion/percurso.js';
import { initCocinaMotion } from './motion/cocinaMotion.js';
import { initMetodoMotion } from './motion/metodoMotion.js';
import { initCatalogoMotion } from './motion/catalogoMotion.js';
import { initFooterMotion } from './motion/footerMotion.js';
import { initSmoothScroll } from './motion/suave.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const app = document.getElementById('app');

app.innerHTML = [
  renderNav(),
  '<main id="main-content">',
  renderTunnel(),
  renderCocina(),
  renderMetodo(),
  renderCatalogo(),
  renderFooter(),
  '</main>'
].join('');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('tunnelCanvas');
const sceneApi = canvas ? createTunnelScene(canvas, { reducedMotion }) : null;

// Orden crítico: crear primero los pins (túnel y método) antes de Lenis
initTunnelTimeline(sceneApi, { reducedMotion });
initMetodoMotion({ reducedMotion });

initCocinaMotion({ reducedMotion });
initCatalogoMotion({ reducedMotion });
initFooterMotion({ reducedMotion });
initNavBehavior();

const smooth = initSmoothScroll({ reducedMotion });

if (smooth && smooth.lenis) {
  smooth.lenis.resize();
}

ScrollTrigger.refresh();

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    ScrollTrigger.refresh();
    if (smooth && smooth.lenis) smooth.lenis.resize();
  });
}

let lastW = window.innerWidth;
let lastH = window.innerHeight;
let resizeTimer = 0;

window.addEventListener('resize', () => {
  if (sceneApi) sceneApi.resize();
  const w = window.innerWidth;
  const h = window.innerHeight;
  const significantChange = w !== lastW || Math.abs(h - lastH) > 120;
  if (!significantChange) return;

  lastW = w;
  lastH = h;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    ScrollTrigger.refresh();
    if (smooth && smooth.lenis) smooth.lenis.resize();
  }, 140);
});
