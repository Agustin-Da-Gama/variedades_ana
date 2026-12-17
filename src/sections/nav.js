import './nav.css';
import wordmarkSvg from '../brand/wordmark.svg?raw';

export function renderNav() {
  return `
    <header class="site-nav" id="siteNav">
      <a href="#inicio" class="nav-brand" aria-label="Variedades Caseras — Volver al inicio">
        <img src="/logo-oficial.png" alt="" class="nav-emblem" width="32" height="32">
        <span class="nav-wordmark">${wordmarkSvg}</span>
      </a>
      <nav class="nav-pills" aria-label="Navegación principal">
        <a href="#catalogo" class="pill">Especialidades</a>
        <a href="#cocina" class="pill">Nuestra cocina</a>
        <a href="#contacto" class="pill">Contacto</a>
      </nav>
    </header>
  `;
}

export function initNavBehavior() {
  const nav = document.getElementById('siteNav');
  if (!nav) return;

  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const hideThreshold = window.innerHeight * 0.5;
    const scrollingDown = y > lastY + 4;
    const scrollingUp = y < lastY - 4;

    if (y > hideThreshold && scrollingDown) {
      nav.classList.add('is-hidden');
    } else if (scrollingUp || y <= hideThreshold) {
      nav.classList.remove('is-hidden');
    }

    if (y > 80) {
      nav.classList.add('is-veiled');
    } else {
      nav.classList.remove('is-veiled');
    }

    lastY = y;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  update();
}
