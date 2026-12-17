import gsap from 'gsap';
import { PROYECTOS_INDICE } from '../data/casos.js';

export function initCatalogoMotion({ reducedMotion = false } = {}) {
  const filterBtns = Array.from(document.querySelectorAll('.catalogo-filter'));
  const list = document.getElementById('catalogoList');
  const rows = Array.from(document.querySelectorAll('.catalogo-row'));
  const countEl = document.getElementById('catalogoCount');
  const preview = document.getElementById('catalogoPreview');
  const previewImg = document.getElementById('catalogoPreviewImg');

  if (!list) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      let visible = 0;
      rows.forEach((row) => {
        const match = cat === 'todas' || row.dataset.category === cat;
        row.hidden = !match;
        if (match) visible++;
      });

      if (countEl) {
        countEl.textContent = `${visible} de ${PROYECTOS_INDICE.length} opciones · Tocá cualquiera para consultar por WhatsApp`;
      }
    });
  });

  const hasFinePointer =
    !reducedMotion && window.matchMedia('(pointer: fine)').matches && window.innerWidth > 820;

  if (!hasFinePointer || !preview || !previewImg) return;

  const xTo = gsap.quickTo(preview, 'x', { duration: 0.55, ease: 'power3.out' });
  const yTo = gsap.quickTo(preview, 'y', { duration: 0.55, ease: 'power3.out' });
  let isVisible = false;

  const clampPos = (clientX, clientY) => {
    const pw = preview.offsetWidth || 240;
    const ph = preview.offsetHeight || 300;
    const pad = 20;
    const x = Math.min(window.innerWidth - pw * 0.5 - pad, Math.max(pw * 0.5 + pad, clientX + 140));
    const y = Math.min(window.innerHeight - ph * 0.5 - pad, Math.max(ph * 0.5 + pad, clientY));
    return { x, y };
  };

  const showPreview = (row, clientX, clientY) => {
    const src = row.dataset.photo;
    if (src && previewImg.getAttribute('src') !== src) {
      previewImg.setAttribute('src', src);
    }

    const pos = clampPos(clientX, clientY);
    const tilt = (Math.random() * 10 - 5).toFixed(2);
    if (!isVisible) {
      isVisible = true;
      gsap.set(preview, {
        x: pos.x,
        y: pos.y,
        rotation: Number(tilt)
      });
      gsap.to(preview, {
        opacity: 1,
        scale: 1,
        duration: 0.28,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    } else {
      gsap.to(preview, {
        rotation: Number(tilt),
        duration: 0.32,
        ease: 'power2.out'
      });
    }
  };

  const hidePreview = () => {
    if (!isVisible) return;
    isVisible = false;
    gsap.to(preview, {
      opacity: 0,
      scale: 0.72,
      duration: 0.22,
      ease: 'power2.in',
      overwrite: 'auto'
    });
  };

  list.addEventListener('pointermove', (e) => {
    if (window.innerWidth <= 820) return;
    const row = e.target.closest('.catalogo-row');
    if (!row || row.hidden) return;
    if (!isVisible) {
      showPreview(row, e.clientX, e.clientY);
    }
    const pos = clampPos(e.clientX, e.clientY);
    xTo(pos.x);
    yTo(pos.y);
  });

  rows.forEach((row) => {
    row.addEventListener('pointerenter', (e) => {
      if (window.innerWidth <= 820) return;
      showPreview(row, e.clientX, e.clientY);
    });

    row.addEventListener('focus', () => {
      if (window.innerWidth <= 820) return;
      const rect = row.getBoundingClientRect();
      showPreview(row, rect.left + rect.width * 0.48, rect.top + rect.height * 0.5);
    });

    row.addEventListener('blur', () => {
      requestAnimationFrame(() => {
        if (!list.contains(document.activeElement)) {
          hidePreview();
        }
      });
    });
  });

  list.addEventListener('pointerleave', hidePreview);
}
