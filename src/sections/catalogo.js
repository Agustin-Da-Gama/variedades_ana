import './catalogo.css';
import { PROYECTOS_INDICE, whatsappUrl } from '../data/casos.js';

const FILTROS = [
  { id: 'todas', label: 'Todas' },
  { id: 'empanaditas', label: 'Empanaditas' },
  { id: 'pastas', label: 'Pastas' },
  { id: 'milanesas', label: 'Milanesas' },
  { id: 'entregas', label: 'Sellado y entrega' }
];

export function renderCatalogo() {
  const filtersHtml = FILTROS.map(
    (f, i) => `
      <button
        type="button"
        class="pill catalogo-filter${i === 0 ? ' is-active' : ''}"
        data-filter="${f.id}"
        aria-pressed="${i === 0 ? 'true' : 'false'}"
      >${f.label}</button>
    `
  ).join('');

  const rowsHtml = PROYECTOS_INDICE.map(
    (item) => `
      <a
        href="${whatsappUrl(item.whatsappQuery)}"
        target="_blank"
        rel="noopener noreferrer"
        class="catalogo-row"
        data-category="${item.categoria}"
        data-photo="${item.foto}"
        data-title="${item.nombre}"
      >
        <span class="catalogo-col-tag">${item.tag}</span>
        <span class="catalogo-col-name">${item.nombre}</span>
        <span class="catalogo-col-detail">${item.detalle}</span>
        <span class="catalogo-col-format">${item.formato}</span>
        <span class="catalogo-mobile-thumb" aria-hidden="true">
          <img src="${item.thumb || item.foto}" alt="" width="64" height="64" loading="lazy" decoding="async">
        </span>
      </a>
    `
  ).join('');

  return `
    <section class="catalogo-section" id="catalogo" aria-labelledby="catalogoHeading">
      <div class="catalogo-head">
        <h2 class="catalogo-title" id="catalogoHeading">Carta y variedades</h2>
        <div class="catalogo-filters" role="group" aria-label="Filtrar especialidades">
          ${filtersHtml}
        </div>
      </div>

      <div class="catalogo-list" id="catalogoList">
        ${rowsHtml}
      </div>

      <p class="catalogo-count" id="catalogoCount" aria-live="polite">
        ${PROYECTOS_INDICE.length} de ${PROYECTOS_INDICE.length} opciones · Tocá cualquiera para consultar por WhatsApp
      </p>

      <div class="catalogo-preview" id="catalogoPreview" aria-hidden="true">
        <img src="/fotos/hero-empanaditas.webp" alt="" id="catalogoPreviewImg" decoding="async">
      </div>
    </section>
  `;
}
