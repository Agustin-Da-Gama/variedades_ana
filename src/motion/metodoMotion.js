import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { METODO_ETAPAS } from '../sections/metodo.js';

gsap.registerPlugin(ScrollTrigger);

export function initMetodoMotion({ reducedMotion = false } = {}) {
  const section = document.getElementById('metodo');
  const stage = section?.querySelector('.metodo-stage');
  const strip = document.getElementById('metodoStrip');
  const fill = document.getElementById('metodoRulerFill');
  const caption = document.getElementById('metodoCaption');
  if (!section || !stage || !strip) return null;

  const frames = Array.from(strip.querySelectorAll('.metodo-frame'));
  const steps = Array.from(section.querySelectorAll('.metodo-step'));
  let activeIndex = 0;

  function setActive(idx) {
    if (idx === activeIndex && frames[idx]?.classList.contains('is-active')) return;
    activeIndex = idx;
    frames.forEach((f, i) => f.classList.toggle('is-active', i === idx));
    steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    if (caption && METODO_ETAPAS[idx]) {
      caption.textContent = METODO_ETAPAS[idx].caption;
    }
  }

  function getTravelDistance() {
    return Math.max(0, strip.scrollWidth - stage.clientWidth);
  }

  function getPinLength() {
    const mult = window.innerWidth <= 768 ? 2.0 : 2.6;
    return Math.round(window.innerHeight * mult);
  }

  const tween = gsap.to(strip, {
    x: () => -getTravelDistance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${getPinLength()}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (fill) {
          fill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
        }
        const idx = Math.min(
          METODO_ETAPAS.length - 1,
          Math.floor(self.progress * METODO_ETAPAS.length)
        );
        setActive(idx);
      }
    }
  });

  if (reducedMotion) {
    setActive(0);
  }

  return tween;
}
