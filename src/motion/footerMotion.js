import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initFooterMotion({ reducedMotion = false } = {}) {
  const stage = document.getElementById('ecoStage');
  const ecoPhotos = Array.from(document.querySelectorAll('.eco-photo'));
  const wordmark = document.getElementById('footerWordmark');

  const isMobile =
    window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;

  if (!reducedMotion && stage && ecoPhotos.length > 0) {
    const activePhotos = isMobile ? ecoPhotos.slice(0, 6) : ecoPhotos;
    const travelFactor = isMobile ? 75 : 160;
    activePhotos.forEach((el) => {
      const depth = parseFloat(el.dataset.ecoDepth || '0.5');
      const travel = travelFactor * depth;
      gsap.fromTo(
        el,
        { y: travel },
        {
          y: -travel,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });
  }

  if (!reducedMotion && wordmark) {
    gsap.fromTo(
      wordmark,
      { yPercent: 105, opacity: 0.2 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: wordmark.parentElement,
          start: 'top 95%',
          end: 'bottom bottom',
          scrub: true
        }
      }
    );
  }

  // Modal accesible de avisos legales y privacidad
  const modal = document.getElementById('legalModal');
  const openLegal = document.getElementById('openLegalBtn');
  const openPrivacy = document.getElementById('openPrivacyBtn');
  const closeBtn = document.getElementById('legalCloseBtn');
  const confirmBtn = document.getElementById('legalConfirmBtn');
  const backdrop = document.getElementById('legalBackdrop');
  if (!modal) return;

  let lastFocus = null;

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };

  const openModal = () => {
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    if (closeBtn) closeBtn.focus();
  };

  [openLegal, openPrivacy].filter(Boolean).forEach((btn) =>
    btn.addEventListener('click', openModal)
  );
  [closeBtn, confirmBtn, backdrop].filter(Boolean).forEach((el) =>
    el.addEventListener('click', closeModal)
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}
