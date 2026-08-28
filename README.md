# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# CorpPortal

Portal corporativo interno construido como taller de práctica. Es una interfaz de una sola página (por ahora) que simula el "Inicio" de un intranet empresarial: navegación lateral, buscador, banner de bienvenida, tarjetas informativas y un panel de últimas noticias.

## Stack técnico

| Tecnología | Uso |
|---|---|
| [React 19](https://react.dev/) | Librería de UI |
| [Vite](https://vitejs.dev/) | Bundler y servidor de desarrollo |
| [React Router DOM v7](https://reactrouter.com/) | Ruteo de páginas |
| [Tailwind CSS v4](https://tailwindcss.com/) | Estilos utility-first, vía `@tailwindcss/vite` |
| [ESLint](https://eslint.org/) | Linting |

## Estructura del proyecto

\`\`\`
Taller-momento-1/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/              # Imágenes e íconos SVG usados en la UI
│   │   ├── hero.png
│   │   ├── unnamed.jpg      # Imagen de fondo del banner de Inicio
│   │   └── icons/
│   ├── components/
│   │   ├── Header.jsx       # Barra superior: buscador, notificaciones, ajustes
│   │   ├── NavLateral.jsx   # Menú lateral de navegación
│   │   └── Cards.jsx        # CardsNew (panel de noticias) y Cardsinfo (tarjetas de features)
│   ├── pages/
│   │   └── Inicio.jsx       # Página principal del portal
│   ├── routes/
│   │   └── routerApp.jsx    # Definición de rutas de la app
│   ├── index.css            # Estilos globales + import de Tailwind
│   └── main.jsx             # Punto de entrada, monta el RouterProvider
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
\`\`\`

## Componentes principales

### `NavLateral`
Menú lateral fijo (`w-70`, `h-screen`) con logo, links de navegación (Inicio, Productos, Servicios, Información) y una tarjeta de usuario ("Admin User — Standard Plan") anclada al fondo.

### `Header`
Barra superior con un campo de búsqueda y accesos a notificaciones y configuración.

### `Cards.jsx`
Exporta dos componentes:
- **`CardsNew`**: lista de tarjetas de noticias (categoría, fecha, título, descripción truncada) usada en el panel lateral "Últimas Noticias".
- **`Cardsinfo`**: grilla de 3 tarjetas de features ("Accesos Rápidos", "Entorno Seguro", "Sincronización Total") con ícono, título y descripción.

### `Inicio` (página)
Compone el layout general en dos columnas dentro de un `main`:
1. **Columna principal** (`flex-1`): banner de bienvenida con imagen de fondo, overlay en degradado, texto y CTA ("Explorar Herramientas"), seguido de `Cardsinfo`.
2. **Panel lateral** (`w-[320px]`): tarjeta "Últimas Noticias" con `CardsNew` y botón "Ver Todo".

## Rutas

| Ruta | Componente |
|---|---|
| `/inicio` | `Inicio` |

> Actualmente no hay una ruta configurada para `/` — al abrir la raíz del sitio hay que navegar manualmente a `/inicio`.

## Requisitos previos

- [Node.js](https://nodejs.org/) 18 o superior
- npm (incluido con Node.js)

## Instalación

\`\`\`bash
git clone https://github.com/svengc/Taller-momento-1.git
cd Taller-momento-1
npm install
\`\`\`

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo de Vite con hot-reload |
| `npm run build` | Genera el build de producción en `dist/` |
| `npm run preview` | Sirve localmente el build de producción para previsualizarlo |
| `npm run lint` | Corre ESLint sobre todo el proyecto |

Por defecto, `npm run dev` sirve la app en `http://localhost:5173`.

## Convenciones de estilo

- Los estilos se manejan con clases utilitarias de Tailwind directamente en el JSX; no se usan archivos `.module.css` por componente.
- Colores de marca usados en la UI:
  - Verde corporativo: `#01685f`
  - Azul claro de fondo (panel de noticias / hover): `#e5eeff`, `#D7E3FD`
- Los contenedores con contenido dinámico que no debe desbordar combinan `flex-1 min-h-0` (para que el hijo respete el alto disponible del padre flex) junto con `line-clamp-*` en los textos.

## Estado del proyecto

Este es un proyecto en construcción (taller de práctica). Pendientes conocidos:
- No hay rutas para "Productos", "Servicios" ni "Información" (los links del menú lateral son `href="#"`).
- No hay ruta configurada para `/` (raíz).
- El contenido de las tarjetas de noticias y features está *hardcodeado* en `Cards.jsx`, no viene de una API.

## Licencia

Sin licencia especificada — proyecto educativo.