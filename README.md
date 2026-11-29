# Frontend Development Lab

A portfolio-style index for hands-on projects completed during the **freeCodeCamp Responsive Web Design curriculum**. These are learning exercises, not commercial products or independently conceived client work.

**Live gallery:** [nithesh7718.github.io/freeCodeCamp](https://nithesh7718.github.io/freeCodeCamp/)

## Projects

| Project | Live demo | Source code |
| --- | --- | --- |
| Balance Sheet | [Open demo](https://nithesh7718.github.io/freeCodeCamp/balance-sheet/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/balance-sheet) |
| Cafe Menu | [Open demo](https://nithesh7718.github.io/freeCodeCamp/cafe-menu/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/cafe-menu) |
| Cat Painting | [Open demo](https://nithesh7718.github.io/freeCodeCamp/cat-painting/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/cat-painting) |
| Cat Photo App | [Open demo](https://nithesh7718.github.io/freeCodeCamp/cat-photo-app/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/cat-photo-app) |
| City Skyline | [Open demo](https://nithesh7718.github.io/freeCodeCamp/city-skyline/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/city-skyline) |
| Coloured Markers | [Open demo](https://nithesh7718.github.io/freeCodeCamp/coloured-markers/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/coloured-markers) |
| Ferris Wheel | [Open demo](https://nithesh7718.github.io/freeCodeCamp/ferris-wheel/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/ferris-wheel) |
| Magazine | [Open demo](https://nithesh7718.github.io/freeCodeCamp/magazine/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/magazine) |
| Nutritional Label | [Open demo](https://nithesh7718.github.io/freeCodeCamp/nutritional-label/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/nutritional-label) |
| Photo Gallery | [Open demo](https://nithesh7718.github.io/freeCodeCamp/photo-gallery/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/photo-gallery) |
| Piano | [Open demo](https://nithesh7718.github.io/freeCodeCamp/piano/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/piano) |
| Quiz | [Open demo](https://nithesh7718.github.io/freeCodeCamp/quiz/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/quiz) |
| Registration Form | [Open demo](https://nithesh7718.github.io/freeCodeCamp/registration-form/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/registration-form) |
| Rothko Painting | [Open demo](https://nithesh7718.github.io/freeCodeCamp/rothko-painting/) | [View files](https://github.com/Nithesh7718/freeCodeCamp/tree/main/rothko-painting) |

## Gallery features

- Search all projects and filter by HTML, CSS, layout, animation, form, accessibility, and typography topics.
- Browse genuine screenshots captured from each project page, or open a responsive desktop, tablet, or mobile live preview.
- Preview controls include reload, fullscreen, open-in-new-tab, and Escape-key close.
- Switch between dark and light themes; the preference is saved in the browser.
- Responsive layouts, keyboard-visible focus, reduced-motion support, lazy-loaded thumbnails, and shareable project anchors.
- Vanilla HTML, CSS, and JavaScript with no build step or external runtime dependencies.

## Repository structure

```text
index.html                 Gallery page
assets/
  css/gallery.css          Gallery styles
  images/                  Gallery favicon and project screenshots
  js/gallery.js            Search, filters, theme, and preview behavior
  js/projects.js           Central project metadata
<project-folder>/
  index.html               Original curriculum exercise
  styles.css               Original project styles, where present
```

The original project folders and their URLs are kept intact. Gallery-only files live in `assets/`.

## Run locally

Serve the repository root with any static HTTP server. For example, with Python:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000/](http://localhost:8000/). Serving over HTTP keeps the live iframe previews working as they do on GitHub Pages; no dependency installation or build is needed.

## Add a project

1. Add the project folder and create a real screenshot of its page at `assets/images/<project-id>.png` (1440 × 900 works well).
2. Add one object to `window.PROJECTS` in `assets/js/projects.js`, including its `id`, `name`, `folder`, source-based `description`, `categories`, `technologies`, `previewImage`, relative `liveUrl` (for example `./new-project/`), and GitHub `sourceUrl`.
3. Use existing category labels from `window.PROJECT_CATEGORIES` where they fit; a project can belong to more than one category.

The gallery count, filters, cards, links, and interactive preview are generated from this metadata.

## Acknowledgment

The exercises in this repository were completed as part of [freeCodeCamp's Responsive Web Design curriculum](https://www.freecodecamp.org/learn/2022/responsive-web-design/). Curriculum content and linked learning assets belong to their respective owners.
