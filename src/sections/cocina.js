import './cocina.css';

const MANIFESTO_TOKENS = [
  { type: 'text', text: 'Cocina' },
  { type: 'text', text: 'familiar' },
  { type: 'text', text: 'en' },
  { type: 'text', text: 'Leandro' },
  { type: 'text', text: 'N.' },
  { type: 'text', text: 'Alem.' },
  { type: 'text', text: 'Elaboramos' },
  { type: 'text', text: 'a' },
  { type: 'text', text: 'mano' },
  { type: 'text', text: 'para' },
  { type: 'text', text: 'tu' },
  { type: 'text', text: 'freezer:' },
  {
    type: 'photo',
    src: '/fotos/hero-empanaditas.webp',
    alt: 'Empanaditas doradas',
    sr: 'empanaditas'
  },
  { type: 'text', text: 'doradas,' },
  {
    type: 'photo',
    src: '/fotos/producto-noquis.webp',
    alt: 'Ñoquis artesanales',
    sr: 'ñoquis'
  },
  { type: 'text', text: 'tiernos,' },
  { type: 'text', text: 'varenikes' },
  { type: 'text', text: 'y' },
  { type: 'text', text: 'berenjenas.' }
];

const MARGIN_NOTES = [
  '100% congelados en origen',
  'Bandejas termoselladas',
  'Fecha de elaboración y vencimiento'
];

const PALETTE_DOTS = [
  { color: '#B5562F', label: 'Terracota dorado' },
  { color: '#2F4A3A', label: 'Verde huerta' },
  { color: '#D8B78C', label: 'Masa casera' },
  { color: '#3B2A20', label: 'Tostado artesanal' },
  { color: '#DECDB8', label: 'Harina seleccionada' },
  { color: '#8A7968', label: 'Piedra de mesada' }
];

export function renderCocina() {
  const wordsHtml = MANIFESTO_TOKENS.map((tok) => {
    if (tok.type === 'photo') {
      return `
        <span class="cocina-word-clip">
          <span class="cocina-word">
            <span class="cocina-inline-photo">
              <img src="${tok.src}" alt="${tok.alt}" loading="lazy" decoding="async">
            </span>
            <span class="sr-only">${tok.sr}</span>
          </span>
        </span>
      `;
    }

    return `
      <span class="cocina-word-clip">
        <span class="cocina-word">${tok.text}</span>
      </span>
    `;
  }).join(' ');

  const notesHtml = MARGIN_NOTES.map(
    (note, i) => `
      <div class="cocina-note" data-cocina-note="${i}">
        <span class="cocina-note-bullet" data-cocina-bullet="${i}" aria-hidden="true"></span>
        <span>${note}</span>
      </div>
    `
  ).join('');

  const dotsHtml = PALETTE_DOTS.map(
    (d) =>
      `<span class="cocina-dot" style="background-color: ${d.color}" title="${d.label}" aria-hidden="true"></span>`
  ).join('');

  return `
    <section class="cocina-section" id="cocina" aria-labelledby="cocinaHeading">
      <div class="cocina-spread" id="cocinaSpread">
        <svg class="cocina-svg-layer" id="cocinaSvg" aria-hidden="true">
          <path class="cocina-thread" data-cocina-thread="0" d=""></path>
          <path class="cocina-thread" data-cocina-thread="1" d=""></path>
          <path class="cocina-thread" data-cocina-thread="2" d=""></path>
        </svg>

        <div class="cocina-main">
          <p class="cocina-kicker" id="cocinaHeading">Nuestra cocina</p>
          <p class="cocina-manifesto" id="cocinaManifesto">
            ${wordsHtml}
          </p>
          <div class="cocina-dots" id="cocinaDots">
            ${dotsHtml}
          </div>
        </div>

        <aside class="cocina-margin" id="cocinaMargin" aria-label="Garantía de elaboración">
          ${notesHtml}
        </aside>
      </div>
    </section>
  `;
}
