import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll({ reducedMotion = false } = {}) {
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const isMobileViewport = window.innerWidth <= 900;

  // En celulares dejamos el scroll nativo de hardware sin bucle constante de Lenis
  if (reducedMotion || isTouch || isMobileViewport) return null;

  const lenis = new Lenis({
    lerp: 0.12,
    smoothWheel: true,
    anchors: true
  });

  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    destroy() {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    }
  };
}
