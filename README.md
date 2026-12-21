# Blog personal · Astro + Tailwind

Blog en español hecho con **Astro 7**, **Tailwind CSS v4** y Markdown/MDX, desplegado en **GitHub Pages**.

Incluye: modo claro/oscuro, View Transitions, resaltado de código con Shiki, fórmulas con KaTeX, cajas de nota/advertencia, tabla de contenidos, barra de progreso de lectura, posts relacionados, tags, paginación, RSS, sitemap, imágenes OG automáticas, buscador con atajo ⌘K (Pagefind) y comentarios (Giscus).

**Sitio:** https://flavioagusto.github.io/flavioyajahuanca/

## Empezar

```bash
npm install
npm run dev        # http://localhost:4321/flavioyajahuanca/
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

- `GITHUB_USER` y `REPO`: ya configurados (`flavioagusto` / `flavioyajahuanca`).
- `SITE.url` y `SITE.base`: como el repo no se llama `flavioagusto.github.io`, el sitio vive en la subruta `/flavioyajahuanca/`. Si algún día usas dominio propio o renombras el repo a `flavioagusto.github.io`, cambia `base` a `'/'`.
- `SITE.title`, `SITE.description`, `AUTHOR`, el menú `NAV` y los temas de la portada `TOPICS`.

> Enlaces internos dentro de un post: usa rutas que incluyan la subruta, por ejemplo `/flavioyajahuanca/blog/otro-post/`. En los componentes usa la función `url()` de `src/utils.ts`.

La foto de perfil es [`src/assets/avatar.jpg`](src/assets/avatar.jpg): para cambiarla, reemplaza ese archivo por otra imagen cuadrada con el mismo nombre. Astro la recorta, la comprime y le quita los metadatos al publicar. La carpeta `imagenes/` (originales) está en `.gitignore` y no se sube.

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
- **Cajas destacadas:** al estilo GitHub. Tipos: `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`.

  ```md
  > [!TIP]
  > Usa `np.linalg.lstsq` en vez de invertir la matriz.
  ```
- **Código:** bloques con lenguaje (` ```python `); tienen botón de copiar.
- **Imagen OG:** se genera sola para cada post en `/og/<slug>.png`.
- **Automáticos:** tiempo de lectura, tabla de contenidos, anclas `#` en los títulos, posts relacionados (por tags en común) y anterior/siguiente.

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

1. El repo es `flavioagusto/flavioyajahuanca` (debe ser público para GitHub Pages gratis).
2. Sube el proyecto:

   ```bash
   git remote add origin git@github.com:flavioagusto/flavioyajahuanca.git
   git push -u origin main
   ```

3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Cada `git push` a `main` ejecuta [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (acción oficial `withastro/action`) y publica el sitio.

El sitio quedará en https://flavioagusto.github.io/flavioyajahuanca/. Si cambias el nombre del repo, ajusta `REPO` en `src/config.ts`.

## 5. Activar comentarios (Giscus)

1. Activa **Discussions** en tu repo (Settings → General → Features) e instala la [app de Giscus](https://github.com/apps/giscus).
2. Entra a [giscus.app](https://giscus.app), escribe tu repo y elige la categoría (recomendado: *Announcements*).
3. Copia `data-repo-id` y `data-category-id` en `GISCUS` dentro de `src/config.ts`:

   ```ts
   export const GISCUS = {
     repo: 'flavioagusto/flavioyajahuanca',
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
   - Subdominio (`blog.midominio.com`): registro **CNAME** → `flavioagusto.github.io`.
   - Dominio raíz: registros **A** a `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. En `src/config.ts` pon `url: 'https://blog.midominio.com'` y `base: '/'`.
4. En **Settings → Pages**, escribe el dominio y activa **Enforce HTTPS**.

## Portada

- **Orden:** saludo → En qué estoy trabajando → Reels → Lo que viene → Temas.
- **Reels:** fila horizontal de tarjetas verticales (estilo YouTube Shorts / Instagram Reels). Al tocar una se abre el visor a pantalla completa justo en ese post (`/blog/?reel=<slug-del-post>`). Si nadie toca, las tarjetas se «reproducen» solas una tras otra (se pausa con el mouse encima, al tocar o con el botón ⏸).
- **En qué estoy trabajando:** libros, cursos, certificaciones, tesis y proyectos en marcha. Se editan en [`src/data/trabajando.ts`](src/data/trabajando.ts) (aparecen en el mismo orden). Cada uno tiene su página en `/trabajando/<slug>/` con todos los posts relacionados.
- **Dashboard de avance:** cuántos frentes hay en curso, cuántos posts escribiste sobre ellos y una barra de avance por cada uno. Se alimenta del campo `progreso` (0–100) o de `pasos` de cada entrada en `src/data/trabajando.ts`:

  ```ts
  progreso: 25,                                       // 25 %
  pasos: { hecho: 8.5, total: 12, unidad: 'cursos' }, // se muestra «8.5 de 12 cursos» y 71 %
  ```

  Para actualizar tu avance, cambia esos números y haz push. `corto` es el nombre que se ve en la barra.
- **Lo que viene:** lo que piensas empezar más adelante. Agrégalo en `src/data/trabajando.ts` con `estado: 'proximo'` (y si quieres `cuando: '2027'`); la sección aparece sola cuando hay al menos uno.
- **Temas:** se editan en `TOPICS` de `src/config.ts`.

### Relacionar un post con algo en lo que estás trabajando

Añade el campo `trabajo` al frontmatter del post con uno o varios `slug` de `src/data/trabajando.ts`:

```md
---
title: 'Mis apuntes del capítulo de flotación'
trabajo: ['wills-mineral-processing']
# ...
---
```

El post aparecerá en la página de ese trabajo, la tarjeta de la portada mostrará cuántos posts tiene, y el post llevará una etiqueta que enlaza de vuelta. Si escribes mal un slug, `npm run build` falla y te dice cuáles son válidos.

## Vista Reels (`/blog/`)

El blog se muestra como un carril vertical infinito al estilo TikTok o Reels: un post por pantalla, con su portada, título, descripción y botones de **Me gusta** (se guarda en el navegador), **Compartir** y **Leer**.

- Se navega deslizando, con la rueda del mouse o con las teclas **↑ ↓** (también **j / k**).
- Al terminar los posts aparece «¡Estás al día!» y el carril vuelve a empezar.
- **Avance automático:** si nadie toca, pasa al siguiente post cada 8 s (la barra de arriba muestra cuánto falta). Tocar, deslizar o usar el teclado lo pausa unos segundos; el botón ⏸ lo apaga y la preferencia se recuerda. Con «reducir movimiento» activado en el sistema, no se mueve solo.
- Las portadas se recortan en vertical (9:16): usa imágenes con el motivo principal al centro.
- La vista clásica en cuadrícula, con paginación y filtro por tags, está en `/blog/lista/`.

## Buscador

Pulsa **⌘K** (Mac), **Ctrl+K** o **/** en cualquier página, o el botón *Buscar* del header. También existe la página `/buscar/`. Pagefind indexa el sitio al final de `npm run build`; en `npm run dev` avisa que el índice no existe, así que usa `npm run build && npm run preview` para probarlo.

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
