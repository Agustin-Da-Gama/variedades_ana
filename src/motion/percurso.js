import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DESTAQUES } from '../data/casos.js';

gsap.registerPlugin(ScrollTrigger);

export function initTunnelTimeline(sceneApi, { reducedMotion = false } = {}) {
  const section = document.getElementById('inicio');
  const hero = document.getElementById('tunnelHero');
  const caseEls = Array.from(document.querySelectorAll('.tunnel-case'));
  const outro = document.getElementById('tunnelOutro');
  const progressBar = document.getElementById('tunnelProgressBar');

  if (!section || !hero || !sceneApi) return null;

  const camState = { z: 6 };
  const puxarProxy = DESTAQUES.map(() => ({ value: 0 }));
  const fadeProxy = DESTAQUES.map(() => ({ value: 1 }));

  const syncScene = () => {
    sceneApi.setTargetZ(camState.z);
    for (let i = 0; i < puxarProxy.length; i++) {
      sceneApi.setFeaturedPuxar(i, puxarProxy[i].value);
      sceneApi.setFeaturedFade(i, fadeProxy[i].value);
    }
  };

  const getTunnelScrollLength = () => {
    const mult = window.innerWidth <= 768 ? 6.0 : 11;
    return Math.round(window.innerHeight * mult);
  };

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${getTunnelScrollLength()}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (progressBar) {
          progressBar.style.transform = `scaleX(${self.progress.toFixed(4)})`;
        }
      }
    },
    onUpdate: syncScene
  });

  // 1. Salida del hero
  tl.to(hero, {
    y: reducedMotion ? 0 : -30,
    autoAlpha: 0,
    duration: 0.9,
    ease: 'power2.out'
  });

  let currentZ = 6;

  // 2. Viaje por los 4 destacados
  DESTAQUES.forEach((d, idx) => {
    const caseEl = caseEls[idx];
    const items = caseEl ? Array.from(caseEl.querySelectorAll('[data-case-el]')) : [];

    const approachZ = d.z + 10;
    const travelDist = Math.abs(currentZ - approachZ);
    const travelDur = Math.max(0.4, travelDist / 9);

    tl.to(camState, {
      z: approachZ,
      duration: travelDur,
      ease: 'none'
    });

    tl.to(
      puxarProxy[idx],
      {
        value: 1,
        duration: 1.3,
        ease: 'power2.inOut'
      },
      '<'
    );

    tl.to(
      camState,
      {
        z: () => d.z + sceneApi.getCoverDistance(idx),
        duration: 1.3,
        ease: 'power2.inOut'
      },
      '<'
    );

    if (caseEl) {
      tl.set(caseEl, {
        autoAlpha: 1,
        onComplete: () => {
          caseEl.classList.add('is-active');
          caseEl.setAttribute('aria-hidden', 'false');
        },
        onReverseComplete: () => {
          caseEl.classList.remove('is-active');
          caseEl.setAttribute('aria-hidden', 'true');
        }
      });

      tl.fromTo(
        items,
        {
          y: reducedMotion ? 0 : 20,
          autoAlpha: 0
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.38,
          stagger: reducedMotion ? 0 : 0.04,
          ease: 'power2.out'
        },
        '-=0.35'
      );

      tl.to({}, { duration: 1.15 });

      tl.to(items, {
        y: reducedMotion ? 0 : -16,
        autoAlpha: 0,
        duration: 0.3,
        stagger: reducedMotion ? 0 : 0.03,
        ease: 'power2.in'
      });

      tl.set(caseEl, {
        autoAlpha: 0,
        onComplete: () => {
          caseEl.classList.remove('is-active');
          caseEl.setAttribute('aria-hidden', 'true');
        },
        onReverseComplete: () => {
          caseEl.classList.add('is-active');
          caseEl.setAttribute('aria-hidden', 'false');
        }
      });
    }

    // Atravesar la fotografía sin saltos (mantiene puxar=1 y se desvanece en los últimos cm)
    const passZ = d.z - 1.3;
    tl.to(camState, {
      z: passZ,
      duration: 0.9,
      ease: 'power2.in'
    });

    tl.to(
      fadeProxy[idx],
      {
        value: 0,
        duration: 0.25,
        ease: 'none'
      },
      '>-0.25'
    );

    tl.set(puxarProxy[idx], { value: 0 });
    tl.set(fadeProxy[idx], { value: 1 });
    currentZ = passZ;
  });

  // 3. Cierre del túnel hasta z = -88
  const endZ = -88;
  tl.to(camState, {
    z: endZ,
    duration: Math.abs(currentZ - endZ) / 9,
    ease: 'none'
  });

  if (outro) {
    tl.fromTo(
      outro,
      { y: reducedMotion ? 0 : 20, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: 'power2.out',
        onStart: () => {
          outro.classList.add('is-active');
          outro.setAttribute('aria-hidden', 'false');
        },
        onReverseComplete: () => {
          outro.classList.remove('is-active');
          outro.setAttribute('aria-hidden', 'true');
        }
      },
      '-=0.55'
    );
  }

  return tl;
}
