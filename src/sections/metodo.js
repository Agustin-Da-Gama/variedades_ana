import './metodo.css';

export const METODO_ETAPAS = [
  {
    code: '01',
    label: 'Selección',
    caption: 'Papas seleccionadas, cebolla, morrón, perejil y materia prima fresca.'
  },
  {
    code: '02',
    label: 'Trazado',
    caption: 'Proporción, peso y cierre liso pensados para una cocción pareja.'
  },
  {
    code: '03',
    label: 'Armado',
    caption: 'Masa trabajada a mano, estrías en madera y cierre firme pieza por pieza.'
  },
  {
    code: '04',
    label: 'Tu mesa',
    caption: 'Del freezer directo a la olla, sartén u horno, doradas y listas para compartir.'
  }
];

function constructionSvg() {
  return `
    <svg viewBox="0 0 360 480" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trazado geométrico de armado artesanal de empanaditas y pastas">
      <rect width="360" height="480" fill="#F7F5F0"/>
      <!-- Líneas finas de construcción -->
      <g stroke="#A9A49A" stroke-width="0.75">
        <line x1="0" y1="120" x2="360" y2="120"/>
        <line x1="0" y1="240" x2="360" y2="240"/>
        <line x1="0" y1="360" x2="360" y2="360"/>
        <line x1="90" y1="0" x2="90" y2="480"/>
        <line x1="180" y1="0" x2="180" y2="480"/>
        <line x1="270" y1="0" x2="270" y2="480"/>
        <circle cx="180" cy="240" r="126"/>
        <circle cx="180" cy="240" r="88" stroke-dasharray="3 4"/>
        <circle cx="180" cy="175" r="46" stroke-dasharray="2 3"/>
        <line x1="54" y1="240" x2="306" y2="240"/>
        <line x1="88" y1="148" x2="272" y2="332"/>
        <line x1="272" y1="148" x2="88" y2="332"/>
      </g>

      <!-- Tres medias lunas artesanales en verde monte (#2F4A3A) -->
      <g stroke="#2F4A3A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <!-- Media luna superior pequeña -->
        <path d="M 146 164 C 162 146, 198 146, 214 164 C 198 176, 162 176, 146 164 Z" fill="rgba(47, 74, 58, 0.08)"/>
        <!-- Media luna central -->
        <path d="M 118 232 C 148 198, 212 198, 242 232 C 212 252, 148 252, 118 232 Z" fill="rgba(47, 74, 58, 0.12)"/>
        <!-- Media luna base -->
        <path d="M 96 310 C 138 266, 222 266, 264 310 C 222 336, 138 336, 96 310 Z" fill="rgba(47, 74, 58, 0.16)"/>
      </g>

      <!-- Cotas discretas -->
      <g fill="#6B5A4E" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" letter-spacing="1.2">
        <text x="24" y="34">LOTE ARTESANAL</text>
        <text x="24" y="454">MASA · ARMADO · SELLADO</text>
      </g>
    </svg>
  `;
}

export function renderMetodo() {
  const stepsHtml = METODO_ETAPAS.map(
    (step, idx) => `
      <div class="metodo-step${idx === 0 ? ' is-active' : ''}" data-metodo-step="${idx}">
        ${step.code} ${step.label}
      </div>
    `
  ).join('');

  return `
    <section class="metodo-section" id="metodo" aria-labelledby="metodoHeading">
      <div class="metodo-header">
        <h2 class="metodo-title" id="metodoHeading">Así se prepara cada lote</h2>
      </div>

      <div class="metodo-stage">
        <div class="metodo-strip" id="metodoStrip">
          <div class="metodo-frame is-active" data-metodo-frame="0">
            <img src="/fotos/metodo-01.webp" alt="Ingredientes frescos sobre madera: papas, morrón rojo, cebolla, perejil, huevos y harina" width="864" height="1152" loading="lazy" decoding="async">
          </div>
          <div class="metodo-frame metodo-frame--svg" data-metodo-frame="1">
            ${constructionSvg()}
          </div>
          <div class="metodo-frame" data-metodo-frame="2">
            <img src="/fotos/metodo-03.webp" alt="Manos amasando ñoquis con estrías y cerrando pastas artesanales sobre tabla de madera" width="864" height="1152" loading="lazy" decoding="async">
          </div>
          <div class="metodo-frame" data-metodo-frame="3">
            <img src="/fotos/hero-empanaditas.webp" alt="Empanaditas (Risoles) doradas y rebozadas servidas en plato cerámico sobre mesa de madera" width="1200" height="896" loading="lazy" decoding="async">
          </div>
        </div>
      </div>

      <div class="metodo-ruler-wrap">
        <div class="metodo-ruler-track" aria-hidden="true">
          <div class="metodo-ruler-fill" id="metodoRulerFill"></div>
        </div>
        <div class="metodo-steps">
          ${stepsHtml}
        </div>
        <p class="metodo-caption" id="metodoCaption">${METODO_ETAPAS[0].caption}</p>
      </div>
    </section>
  `;
}
