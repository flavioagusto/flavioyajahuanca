# Blog personal · Astro + Tailwind

Blog en español hecho con **Astro 7**, **Tailwind CSS v4** y Markdown/MDX, desplegado en **GitHub Pages**.

Incluye: modo claro/oscuro, View Transitions, resaltado de código con Shiki, fórmulas con KaTeX, tabla de contenidos, tags, paginación, RSS, sitemap, imágenes OG automáticas, buscador (Pagefind) y comentarios (Giscus).

## Empezar

```bash
npm install
npm run dev        # http://localhost:4321
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo (muestra también los borradores) |
| `npm run build` | Construye el sitio en `dist/` y genera el índice de búsqueda |
| `npm run preview` | Sirve `dist/` localmente (aquí sí funciona el buscador) |
| `npm run check` | Revisa tipos y el contenido con `astro check` |

> Requiere Node 22.23 o superior.

## 1. Configura tus datos (hazlo primero)

Todo lo personal está en [`src/config.ts`](src/config.ts):

- `GITHUB_USER`: tu usuario de GitHub (ahora dice `tu-usuario`).
- `SITE.url` y `SITE.base`: `url` es la dirección final del sitio. Si el repo se llama `tu-usuario.github.io`, deja `base: '/'`. Si va en una subruta (`tu-usuario.github.io/mi-blog`), pon `base: '/mi-blog'`.
- `SITE.title`, `SITE.description`, `AUTHOR` y el menú `NAV`.

Cambia también la foto: reemplaza [`src/assets/avatar.svg`](src/assets/avatar.svg) por tu imagen (por ejemplo `avatar.jpg`) y actualiza el `import` en `src/pages/index.astro` y `src/pages/sobre-mi.astro`.

## 2. Crear un post nuevo

Crea un archivo `.md` (o `.mdx`) en `src/content/blog/`. El nombre del archivo será la URL: `mi-post.md` → `/blog/mi-post/`.

```md
---
title: 'Título del post'
description: 'Resumen de una o dos líneas (máx. 220 caracteres).'
pubDate: 2026-12-25
tags: ['python', 'ciencia de datos']
cover: ../../assets/covers/mi-portada.jpg   # opcional
coverAlt: 'Descripción de la portada'
draft: false                                  # true = no se publica
---

Tu contenido aquí.
```

- **Borradores:** con `draft: true` el post se ve en `npm run dev`, pero no se publica.
- **Portadas e imágenes:** guárdalas en `src/assets/` y enlázalas con ruta relativa; Astro las optimiza.
- **Fórmulas:** `$E = mc^2$` en línea, y `$$ ... $$` en bloque.
- **Código:** bloques con lenguaje (` ```python `); tienen botón de copiar.
- **Imagen OG:** se genera sola para cada post en `/og/<slug>.png`.
- **Tiempo de lectura, tabla de contenidos, anterior/siguiente:** automáticos.

## 3. Cambiar colores y fuentes

**Colores:** en [`src/styles/global.css`](src/styles/global.css), bloque `:root` (modo claro) y `.dark` (modo oscuro). Para otro acento cambia `--accent` y `--accent-soft`. Verifica el contraste (mínimo 4.5:1) con [contrast-ratio.com](https://contrast-ratio.com).

| Acento | Claro (`:root`) | Oscuro (`.dark`) |
| --- | --- | --- |
| Índigo (actual) | `#4338ca` | `#a5b4fc` |
| Esmeralda | `#047857` | `#6ee7b7` |
| Rosa | `#be185d` | `#f9a8d4` |

Para las imágenes OG, el color vive en [`src/lib/og.ts`](src/lib/og.ts) (busca `#4338ca`).

**Fuentes:** se cargan en local con `@fontsource`. Para cambiarlas:

```bash
npm i @fontsource-variable/inter
```

Luego, en `global.css`, cambia el `@import` de Geist por `@import "@fontsource-variable/inter/index.css";` y la variable `--font-sans` por `"Inter Variable"`. Para el código, igual con `--font-mono`.

**Temas de código (Shiki):** en `astro.config.mjs`, `shikiConfig.themes` (ahora `github-light` y `vitesse-dark`).

## 4. Desplegar en GitHub Pages

1. Crea en GitHub el repo `tu-usuario.github.io` (público).
2. Sube el proyecto:

   ```bash
   git remote add origin https://github.com/tu-usuario/tu-usuario.github.io.git
   git push -u origin main
   ```

3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Cada `git push` a `main` ejecuta [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (acción oficial `withastro/action`) y publica el sitio.

Si el repo tiene otro nombre (subruta), ajusta `SITE.url` y `SITE.base` en `src/config.ts` (ver paso 1).

## 5. Activar comentarios (Giscus)

1. Activa **Discussions** en tu repo (Settings → General → Features) e instala la [app de Giscus](https://github.com/apps/giscus).
2. Entra a [giscus.app](https://giscus.app), escribe tu repo y elige la categoría (recomendado: *Announcements*).
3. Copia `data-repo-id` y `data-category-id` en `GISCUS` dentro de `src/config.ts`:

   ```ts
   export const GISCUS = {
     repo: 'tu-usuario/tu-usuario.github.io',
     repoId: 'R_xxxxxxxx',
     category: 'Announcements',
     categoryId: 'DIC_xxxxxxxx',
   };
   ```

Mientras estén vacíos, la sección de comentarios no aparece. El tema de Giscus sigue al modo claro/oscuro del sitio.

## 6. Dominio propio

1. Crea `public/CNAME` con tu dominio en una sola línea (descomenta/crea el archivo):

   ```text
   # public/CNAME
   blog.midominio.com
   ```

2. En tu proveedor DNS:
   - Subdominio (`blog.midominio.com`): registro **CNAME** → `tu-usuario.github.io`.
   - Dominio raíz: registros **A** a `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. En `src/config.ts` pon `url: 'https://blog.midominio.com'` y `base: '/'`.
4. En **Settings → Pages**, escribe el dominio y activa **Enforce HTTPS**.

## Buscador

Pagefind indexa el sitio al final de `npm run build`. En `npm run dev` la página `/buscar/` avisa que el índice no existe; usa `npm run build && npm run preview` para probarlo.

## Estructura

```text
src/
├─ config.ts            # datos del sitio, Giscus, menú
├─ content.config.ts    # esquema tipado de los posts
├─ content/blog/        # tus posts (.md / .mdx)
├─ assets/              # portadas, figuras, avatar
├─ components/          # Header, PostCard, TOC, Giscus…
├─ layouts/BaseLayout.astro
├─ lib/og.ts            # generador de imágenes OG (satori)
├─ pages/               # rutas: inicio, blog, tags, sobre-mi, 404, rss…
├─ plugins/             # remark: tiempo de lectura
└─ styles/global.css    # tokens de diseño y estilos del contenido
```
