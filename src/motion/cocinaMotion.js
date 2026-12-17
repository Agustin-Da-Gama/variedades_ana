import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initCocinaMotion({ reducedMotion = false } = {}) {
  const section = document.getElementById('cocina');
  const spread = document.getElementById('cocinaSpread');
  if (!section || !spread) return;

  const words = Array.from(section.querySelectorAll('.cocina-word'));
  const dots = Array.from(section.querySelectorAll('.cocina-dot'));
  const notes = Array.from(section.querySelectorAll('.cocina-note'));
  const threads = Array.from(section.querySelectorAll('.cocina-thread'));

  function getLineEndElements() {
    const lines = [];
    for (const w of words) {
      const r = w.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const lastLine = lines[lines.length - 1];
      if (!lastLine || Math.abs(r.top - lastLine.top) > r.height * 0.55) {
        lines.push({ top: r.top, items: [{ el: w, rect: r }] });
      } else {
        lastLine.items.push({ el: w, rect: r });
      }
    }

    // Elegir el último elemento de 3 líneas distintas (nunca cruza palabras de la misma línea)
    const count = lines.length;
    if (count === 0) return [];
    const indices =
      count >= 4
        ? [0, Math.floor((count - 1) / 2), count - 2]
        : count === 3
        ? [0, 1, 2]
        : [0, Math.min(1, count - 1), Math.min(2, count - 1)];

    return indices.map((lineIdx) => {
      const lineItems = lines[lineIdx].items;
      return lineItems[lineItems.length - 1];
    });
  }

  function layoutThreads() {
    if (window.innerWidth <= 900) {
      notes.forEach((n) => {
        n.style.top = '';
      });
      return;
    }

    const spreadRect = spread.getBoundingClientRect();
    const lineEnds = getLineEndElements();

    for (let i = 0; i < 3; i++) {
      const endInfo = lineEnds[i];
      const note = notes[i];
      const bullet = section.querySelector(`[data-cocina-bullet="${i}"]`);
      const path = threads[i];
      if (!endInfo || !note || !bullet || !path) continue;

      const clipEl = endInfo.el.parentElement || endInfo.el;
      const anchorRect = clipEl.getBoundingClientRect();
      const rawTop = anchorRect.top - spreadRect.top + anchorRect.height * 0.34;
      const prevTop = i > 0 ? parseFloat(notes[i - 1].style.top || '0') + 36 : 0;
      const topOffset = Math.max(rawTop, prevTop);
      note.style.top = `${topOffset}px`;

      const bulletRect = bullet.getBoundingClientRect();
      const x1 = anchorRect.right - spreadRect.left + 18;
      const y1 = anchorRect.top - spreadRect.top + anchorRect.height * 0.54;
      const x2 = bulletRect.left - spreadRect.left - 8;
      const y2 = bulletRect.top - spreadRect.top + bulletRect.height * 0.5;

      const dx = Math.max(40, x2 - x1);
      const dip = 16 + i * 4;
      const cx1 = x1 + dx * 0.38;
      const cy1 = y1 + dip;
      const cx2 = x1 + dx * 0.72;
      const cy2 = y2 - dip * 0.35;

      path.setAttribute('d', `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`);
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = '0';
      } else if (!path.dataset.drawn) {
        path.style.strokeDashoffset = `${len}`;
      }
    }
  }

  layoutThreads();
  window.addEventListener('resize', layoutThreads);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      requestAnimationFrame(layoutThreads);
      setTimeout(layoutThreads, 180);
    });
  }

  if (reducedMotion) return;

  const isMobile =
    window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 900;

  if (isMobile) {
    const manifesto = document.getElementById('cocinaManifesto');
    if (manifesto) {
      gsap.from(manifesto, {
        y: 22,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true
        }
      });
    }
  } else {
    gsap.from(words, {
      yPercent: 105,
      opacity: 0,
      duration: 0.75,
      stagger: 0.022,
      ease: 'power3.out',
      clearProps: 'willChange,transform',
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
        once: true
      }
    });
  }

  gsap.from(dots, {
    scale: 0,
    opacity: 0,
    duration: 0.5,
    stagger: 0.05,
    ease: 'back.out(2.2)',
    clearProps: 'transform',
    scrollTrigger: {
      trigger: '#cocinaDots',
      start: 'top 85%',
      once: true
    }
  });

  if (window.innerWidth > 900) {
    gsap.set(notes, { opacity: 0, x: 8 });

    threads.forEach((path, i) => {
      const note = notes[i];
      if (!path || !note) return;

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: `top+=${i * 60} 58%`,
          end: `top+=${220 + i * 60} 30%`,
          scrub: true,
          onUpdate: (self) => {
            if (self.progress >= 0.85) {
              path.dataset.drawn = '1';
              gsap.to(note, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
            } else {
              gsap.to(note, { opacity: 0, x: 8, duration: 0.2, overwrite: 'auto' });
            }
          }
        }
      });
    });
  }
}
