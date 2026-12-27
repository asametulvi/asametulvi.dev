# asametulvi.dev

My personal website: a fast, single-page site in English and Turkish.

**Live:** [asametulvi.dev](https://asametulvi.dev)

## Features

- Static HTML with no client-side JavaScript
- English (`/`) and Turkish (`/tr/`) versions
- Responsive layout, from small phones to wide screens
- CSS-only load animation that respects reduced-motion settings
- Automatically resized WebP images
- Custom 404 page

## Tech stack

- [Astro](https://astro.build) and TypeScript
- Plain CSS
- [Nunito](https://fontsource.org/fonts/nunito), self-hosted with Fontsource
- [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) for hosting

## Getting started

```sh
npm install
npm run dev
```

The site runs at `http://localhost:4321`.

## Commands

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the development server             |
| `npm run build`   | Type-check and build the site to `dist/` |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Check the code with ESLint               |
| `npm run format`  | Format the code with Prettier            |

## Project structure

```text
src/
├── assets/       Images
├── components/   Page content shared by both languages
├── data/         Text and links (content.ts)
├── icons/        SVG icons
├── layouts/      HTML shell and metadata
├── pages/        Routes: /, /tr/ and 404
└── styles/       Global CSS
```
