# Jyoti Rani: Developer Portfolio

A personal portfolio site built with React 19, TypeScript, Vite and Tailwind CSS v4.

## Tech stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Framer Motion for animation
- Lucide icons

## Getting started

Requires Node.js 22 and pnpm (versions are pinned in `.mise.toml`).

```sh
pnpm install
pnpm dev
```

## Scripts

| Command        | What it does                           |
| -------------- | -------------------------------------- |
| `pnpm dev`     | Start the local dev server             |
| `pnpm build`   | Build the production site into `dist/` |
| `pnpm preview` | Serve the production build locally     |
| `pnpm format`  | Format the code with oxfmt             |

## Project structure

```
src/
  App.tsx         Main layout and sections
  portfolio.ts    Content: projects, experience, skills, contact links
  Dashboards.tsx  Dashboard demos (sample data, no backend)
  PlantArt.tsx    Decorative artwork
  index.css       Global styles and Tailwind import
public/           Favicons and static assets
```

To update the content, edit `src/portfolio.ts`.

## Deployment

Run `pnpm build` and deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages and so on). Configure the host to serve `index.html` for `/projects/*` so case-study links work when opened directly.

`index.html` currently has a `noindex` meta tag. Remove it if you want search engines to index the site.
