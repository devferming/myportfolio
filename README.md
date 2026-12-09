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
| CV | `public/CV_ES.pdf`, `public/CV_EN.pdf` |

Las fotos cambian con el tema: `hero-dark.webp` y `about-dark.webp` se ven en modo oscuro,
`hero-light.webp` y `about-light.webp` en modo claro.

## Estructura

```
src/
  App.tsx              rutas: /  y  /caso/zoomcash
  context/Prefs.tsx    tema e idioma (se guardan en el navegador)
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

`netlify.toml` ya define el build (`npm run build` → `dist`), la redirección de la SPA
para que `/caso/zoomcash` funcione al recargar, y la caché de recursos.

## Pendientes antes de publicar

- Correo, WhatsApp y LinkedIn en `src/data/site.ts`.
- Cifras reales de ZoomCash (`case.results`).
- Capturas de Simulacros Saber, GridBot y la app Flutter.
- Confirmar permiso para nombrar a cada cliente.
- Confirmar el año de inicio de la cronología (2011).
