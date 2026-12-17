import './footer.css';
import wordmarkSvg from '../brand/wordmark.svg?raw';
import { ECO_FOTOS, BRAND_CONFIG, whatsappUrl } from '../data/casos.js';

export function renderFooter() {
  const ecoHtml = ECO_FOTOS.map((f) => {
    const blur = ((1 - f.depth) * 6).toFixed(2);
    const opacity = (0.45 + f.depth * 0.5).toFixed(2);
    return `
      <div
        class="eco-photo"
        data-eco-depth="${f.depth}"
        style="left: ${f.x}; top: ${f.y}; width: ${f.w}px; opacity: ${opacity}; filter: blur(${blur}px);"
      >
        <img src="${f.src}" alt="${f.alt}" loading="lazy" decoding="async">
      </div>
    `;
  }).join('');

  return `
    <section class="footer-section" id="contacto" aria-labelledby="contactoHeading">
      <div class="eco-stage" id="ecoStage">
        <div class="eco-field" aria-hidden="true">
          ${ecoHtml}
        </div>

        <div class="eco-quote-wrap">
          <p class="eco-quote" id="contactoHeading">
            “Trabajamos en pequeños lotes y congelamos cada porción en origen para conservar intacto el sabor casero hasta tu mesa.”
          </p>
          <p class="eco-author">
            ${BRAND_CONFIG.name} · ${BRAND_CONFIG.city}
          </p>
        </div>
      </div>

      <footer class="site-footer">
        <div class="footer-cols">
          <div>
            <h2 class="footer-cta-title">¿Querés coordinar un pedido?</h2>
            <a
              href="${whatsappUrl(BRAND_CONFIG.defaultWhatsappMessage)}"
              target="_blank"
              rel="noopener noreferrer"
              class="pill pill--dark pill--lg"
            >
              Escribir por WhatsApp →
            </a>
          </div>

          <div class="footer-info-col">
            <a href="${whatsappUrl(BRAND_CONFIG.defaultWhatsappMessage)}" target="_blank" rel="noopener noreferrer" class="footer-link">
              ${BRAND_CONFIG.phoneDisplay}
            </a>
            <span>${BRAND_CONFIG.fullLocation}</span>
            <span class="footer-muted">Retiro coordinado previamente y envíos a convenir en zona urbana.</span>
          </div>

          <div class="footer-links-col">
            <a href="${BRAND_CONFIG.instagramUrl}" target="_blank" rel="noopener noreferrer" class="footer-link">
              Instagram (${BRAND_CONFIG.instagramUser})
            </a>
            <a href="${whatsappUrl(BRAND_CONFIG.defaultWhatsappMessage)}" target="_blank" rel="noopener noreferrer" class="footer-link">
              WhatsApp directo
            </a>
            <button type="button" class="footer-link" id="openLegalBtn">
              Avisos legales
            </button>
            <button type="button" class="footer-link" id="openPrivacyBtn">
              Política de privacidad
            </button>
          </div>
        </div>

        <div class="footer-meta-bar">
          <span>&copy; 2026 Variedades Caseras. Todos los derechos reservados. Desarrollado por Agustín Nicolás Da Gama.</span>
          <span>100% congelados y sellados · Fecha de elaboración y vencimiento</span>
        </div>

        <div class="footer-wordmark-clip">
          <div class="footer-wordmark" id="footerWordmark" aria-hidden="true">
            ${wordmarkSvg}
          </div>
        </div>
      </footer>
    </section>

    <div class="legal-modal" id="legalModal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="legalModalTitle">
      <div class="legal-backdrop" id="legalBackdrop"></div>
      <div class="legal-card">
        <div class="legal-head">
          <h2 id="legalModalTitle">Avisos legales y cadena de frío</h2>
          <button type="button" class="legal-close" id="legalCloseBtn" aria-label="Cerrar avisos legales">&times;</button>
        </div>
        <div class="legal-body">
          <h3>1. Identificación</h3>
          <p>
            El presente sitio corresponde al emprendimiento gastronómico familiar <strong>Variedades Caseras</strong>, radicado en <strong>Leandro N. Alem, Misiones, República Argentina</strong>.
          </p>
          <h3>2. Productos congelados y trazabilidad</h3>
          <p>
            Nuestras cuatro especialidades —Empanaditas (Risoles) para freír, Ñoquis, Varenikes y Milanesas de berenjena— se entregan <strong>100% congeladas</strong>, selladas en bandejas herméticas y rotuladas con fecha de elaboración y fecha de vencimiento. Es responsabilidad del cliente mantener la cadena de frío (-18°C en freezer) tras la recepción.
          </p>
          <h3>3. Modalidad de pedidos y privacidad</h3>
          <p>
            Los pedidos y consultas se coordinan exclusivamente por mensaje directo (WhatsApp <strong>${BRAND_CONFIG.phoneDisplay}</strong> e Instagram <strong>${BRAND_CONFIG.instagramUser}</strong>), sin horario de local comercial abierto al público. Los datos de contacto provistos para coordinar un pedido no se comparten ni ceden a terceros.
          </p>
        </div>
        <div class="legal-foot">
          <button type="button" class="pill pill--dark" id="legalConfirmBtn">Entendido</button>
        </div>
      </div>
    </div>
  `;
}
