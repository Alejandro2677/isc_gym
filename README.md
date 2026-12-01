# ISC GYM — Web

Landing de ISC GYM (Puerto Lumbreras). React + Vite + Tailwind CSS v4.

## Arrancar

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # genera /dist para subir al hosting
```

## Dónde se cambia cada cosa

- **Textos, horarios, clases, precios y promos:** `src/data/gym.js`
- **Colores y fuentes:** bloque `@theme` en `src/index.css`
- **Secciones:** `src/components/`

## Pendiente

- [ ] Fotos reales en `public/img/` y pasar `src` a los `<Placeholder>` (Hero)
- [ ] Precios reales (`[PRECIO]` en `src/data/gym.js`)
- [ ] Promo "Misión: los tres a ISC" caducó el 30/11 → `activa: false` o una nueva
- [ ] Logo original del gimnasio (ahora es una recreación en `Logo.jsx`)

## Publicar

Cada `git push` a `main` publica la web en GitHub Pages automáticamente
(`.github/workflows/deploy.yml`). URL: `https://<usuario>.github.io/isc_gym/`

Para imágenes de `public/` usa `` `${import.meta.env.BASE_URL}img/foto.jpg` `` en vez de `/img/foto.jpg`.
