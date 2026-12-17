# Variedades Caseras

Sitio web oficial de **Variedades Caseras** (Leandro N. Alem, Misiones, Argentina): comida casera artesanal 100% congelada y sellada, con fecha de elaboración y fecha de vencimiento.

## Especialidades

1. **Empanaditas (Risoles)** — listas para freír directo del freezer (carne, pollo, choclo, acelga, jamón y queso).
2. **Ñoquis** — pasta artesanal con estrías marcadas a mano.
3. **Varenikes** — de ricota o de papa con cebolla caramelizada, cierre artesanal liso.
4. **Milanesas de berenjena** — rebozado casero listo para horno, sartén o freidora.

## Comandos

```bash
npm install
npm run dev      # Servidor de desarrollo Vite
npm run build    # Genera la carpeta estática dist/
npm run preview  # Vista previa del build en dist/
```

Para publicar en Firebase Hosting:

```bash
npm run build
firebase deploy
```

## Estructura

- `index.html`: entrada principal y metadatos SEO / Open Graph.
- `src/data/`: catálogo real (`casos.js`) y registro de texturas del túnel (`pecas.json`).
- `src/sections/`: barra fija (`nav`), túnel 3D (`tunnel`), manifiesto (`cocina`), tira de preparación (`metodo`), índice filtrable (`catalogo`) y pie con legales (`footer`).
- `src/motion/`: escena Three.js (`cena.js`), timelines GSAP + ScrollTrigger y scroll suave desktop (`suave.js`).
- `public/`: fotografías optimizadas en WebP (`fotos/`, `fotos/wall/`), logotipo, favicon, `manifest.json`, `robots.txt` y `sitemap.xml`.
