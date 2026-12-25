# [Arcade Fieldnotes](https://arcade-fieldnotes.vercel.app/)

An independent portfolio project about discovering fictional indie games. Browse titles by genre and tag, explore the featured carousel, or open a detail drawer from the catalog. Each game also has a standalone URL.

The artwork and catalog are made for this demo. Titles, ratings, and play counts are sample data. The **Play Now** buttons are preview controls and do not launch games.

## Built with

- Next.js App Router and TypeScript
- Tailwind CSS for the responsive layout
- Embla Carousel for featured art and game details
- Parallel and intercepting routes for the game detail drawer

## Run locally

Use Node.js 26 (`nvm use` if you use nvm).

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The catalog and images are bundled locally.

Run `npm run build` to create a production build or `npm run lint` to check the source.
