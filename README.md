# HOTEL PRO ITALIA (v2 — Fiel al diseño original + Bebas Neue & Animaciones)

Proyecto completo en **React 18 + Vite + Tailwind CSS**, fiel a la estructura, paleta dark navy / cream y secciones de las capturas originales, mejorado con tipografía **Bebas Neue + Plus Jakarta Sans** y animaciones suaves al hacer scroll.

## Cómo ejecutarlo en VS Code

1. Descomprime la carpeta `hotel-pro-italia-v2`.
2. Ábrela en **VS Code**.
3. Abre la terminal integrada (`Ctrl + ñ` o `Ctrl + \``) y ejecuta:
   ```bash
   npm install
   npm run dev
   ```
4. Abre `http://localhost:5173` en tu navegador.

## Estructura del proyecto

- `src/components/Reveal.jsx` — Componente reutilizable con `IntersectionObserver` para animaciones suaves al hacer scroll.
- `src/components/Navbar.jsx` — Barra de navegación superior oscura con estado activo y menú móvil.
- `src/components/Footer.jsx` — Pie de página institucional fiel al diseño original.
- `src/components/Modals.jsx` — Modal de contacto (`Parla con Noi`), visor de guías PDF y lector lateral de artículos del Blog.
- `src/data/content.js` — Todos los textos, estadísticas, 9 módulos de `AGENT.HOST`, servicios, guías y artículos.
- `src/App.jsx` — Todas las páginas (`Home`, `Prodotti`, `Servizi`, `Guide`, `Blog`, `Mentoring`, `Academy`, `Esplora`).
