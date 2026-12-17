import './tunnel.css';
import wordmarkSvg from '../brand/wordmark.svg?raw';
import { DESTAQUES, BRAND_CONFIG, whatsappUrl } from '../data/casos.js';

export function renderTunnel() {
  const casesHtml = DESTAQUES.map(
    (item) => `
      <article class="tunnel-case" data-case-id="${item.id}" aria-hidden="true">
        <div class="tunnel-case-mist" aria-hidden="true"></div>
        <div class="tunnel-case-num" data-case-el>${item.num} / ${item.total}</div>
        <div class="tunnel-case-bottom">
          <div class="tunnel-case-copy">
            <div class="tunnel-case-meta" data-case-el>${item.meta}</div>
            <h2 class="tunnel-case-title" data-case-el>${item.cliente}</h2>
            <p class="tunnel-case-resumo" data-case-el>${item.resumo}</p>
          </div>
          <div class="tunnel-case-cta" data-case-el>
            <a href="${whatsappUrl(item.whatsappQuery)}" target="_blank" rel="noopener noreferrer" class="pill pill--dark">
              ${item.ctaLabel}
            </a>
          </div>
        </div>
      </article>
    `
  ).join('');

  return `
    <section class="tunnel-section" id="inicio" aria-label="Recorrido por nuestras especialidades">
      <canvas class="tunnel-canvas" id="tunnelCanvas"></canvas>

      <div class="tunnel-hero" id="tunnelHero">
        <div class="tunnel-headline-wrap">
          <h1 class="tunnel-headline">
            Comida casera hecha a mano,<br>lista siempre en tu freezer.
          </h1>
        </div>

        <div class="tunnel-hero-bottom">
          <div class="tunnel-giant-wordmark" aria-hidden="true">
            ${wordmarkSvg}
          </div>

          <div class="tunnel-hero-meta">
            <span class="tunnel-glass-pill">Desplázate para entrar</span>
            <span class="tunnel-glass-pill">${BRAND_CONFIG.city} · ${BRAND_CONFIG.orderMode}</span>
          </div>
        </div>
      </div>

      <div class="tunnel-cases" id="tunnelCases">
        ${casesHtml}
      </div>

      <div class="tunnel-outro" id="tunnelOutro" aria-hidden="true">
        <p class="tunnel-outro-title">Cuatro especialidades, hechas a mano.</p>
        <a href="#catalogo" class="pill pill--dark">Ver carta y variedades</a>
      </div>

      <div class="tunnel-progress-track" aria-hidden="true">
        <div class="tunnel-progress-bar" id="tunnelProgressBar"></div>
      </div>
    </section>
  `;
}
