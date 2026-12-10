# Portafolio de Fermín Gutiérrez — 2027

Sitio personal: **Lead Developer · Full Stack · UI/UX**.
React 19 + Vite + TypeScript, en español e inglés, con modo oscuro y claro.

Publicado en https://gferminportfolio.netlify.app

## Correr en local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # revisa tipos y genera dist/
npm run preview   # sirve dist/ para probar el resultado final
```

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Correo, WhatsApp, LinkedIn, CV | `src/data/site.ts` (si un campo está vacío, su botón no aparece) |
| Todos los textos en español | `src/i18n/es.ts` |
| Todos los textos en inglés | `src/i18n/en.ts` (misma forma que `es.ts`) |
| Cifras del caso ZoomCash | `case.results` en `es.ts` y `en.ts` (vacío = se muestra "Pendiente") |
| Proyectos de "Más proyectos" | `more.projects` en `es.ts` y `en.ts` |
| Logos de tecnologías | `src/data/logos.ts` (simple-icons, CC0) |
| Colores del tema | variables al inicio de `src/styles/global.css` |
| Fotos y capturas | `public/img/` |
| CV | `public/CV_ES.pdf`, `public/CV_EN.pdf` (una página A4, texto seleccionable) |

Las fotos cambian con el tema: `hero-dark.webp` y `about-dark.webp` se ven en modo oscuro,
`hero-light.webp` y `about-light.webp` en modo claro.

## Estructura

```
src/
  routes.ts            rutas por idioma, URL del sitio y metadatos (<head>) de cada página
  App.tsx              rutas: /, /caso/zoomcash, /en y /en/case/zoomcash
  entry-server.tsx     render en build para el prerenderizado
  context/Prefs.tsx    tema (se guarda en el navegador) e idioma (sale de la URL)
  components/          una sección del inicio por archivo
  pages/               Home y el caso de estudio de ZoomCash
  i18n/                textos ES / EN
  data/                datos de contacto y logos
  styles/              estilos globales, del inicio y del caso
```

## Formulario de contacto

Usa EmailJS con las variables `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` y
`VITE_EMAILJS_PUBLIC_KEY` (en `.env` o en las variables de entorno de Netlify).
Los campos se llaman `name`, `email`, `phone` y `message`, igual que en la versión anterior,
así que la plantilla de EmailJS existente sigue funcionando.

## Despliegue

`npm run build` revisa tipos, genera `dist/` y luego `scripts/prerender.mjs` escribe un HTML
completo por página e idioma, con su título, descripción, canonical, `hreflang` y Open Graph,
más `sitemap.xml` y las páginas 404 en español e inglés. `public/robots.txt` apunta al sitemap.

| URL | Archivo |
| --- | --- |
| `/` | `dist/index.html` |
| `/en` | `dist/en.html` |
| `/caso/zoomcash` | `dist/caso/zoomcash.html` |
| `/en/case/zoomcash` | `dist/en/case/zoomcash.html` |

Para agregar una página: su ruta en `PATHS` (`src/routes.ts`), sus textos en `meta.pages`
de `es.ts` y `en.ts`, y su `<Route>` en `App.tsx`. El prerenderizado y el sitemap la toman solos.
Si cambia el dominio, se edita `SITE_URL` en `src/routes.ts` y las URLs de `index.html` y `public/robots.txt`.

`netlify.toml` define el build y la caché de recursos. Ya no hay redirección de SPA:
cualquier otra dirección recibe la 404 con su código 404 real.

## Pendientes antes de publicar

- Capturas de Simulacros Saber, GridBot y la app Flutter.
- Confirmar permiso para nombrar a cada cliente.
