# [Game Zop](https://game-zop.vercel.app/)

A game discovery project built with Next.js, TypeScript, and Tailwind CSS. Browse featured, top-rated, and most-played games, explore categories and tags, and open a game to see screenshots, previews, and related titles.

![Game Zop game library](public/game-library.png)

## How it works

- The Next.js App Router uses parallel and intercepting routes to open game details in a drawer from the catalog while keeping a standalone page for direct links.
- Embla Carousel powers the featured and game preview carousels.
- The catalog reads from `src/data.json`. Images load directly from Gamezop's CDN, and video previews use YouTube.

## Run locally

Use Node.js 26 (`nvm use` if you use nvm).

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The bundled catalog works without an API key or `.env` file.

Run `npm run build` to create a production build or `npm run lint` to check the source.
