# 🦒 Zoo Rater

A small, fun app for rating every zoo in Denmark as a family. Pick your name, rate a zoo across a few categories, and see how it stacks up against the others on the leaderboard.

## Features

- **No passwords** — pick your name (or add a new family member) from the welcome screen.
- **Rate a zoo** on Animals, Facilities, Food, Price/Value, Kid-friendliness, and Overall (1-10 each), plus a favorite animal and a free-text comment.
- **Leaderboard** — zoos ranked by average Overall score, with per-category averages and rater counts.
- **Zoo detail page** — see everyone's individual rating for a zoo.
- **My Ratings** — see and edit your own ratings; rating the same zoo again updates your existing rating instead of creating a duplicate.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind CSS
- [Prisma ORM](https://www.prisma.io) with the `@prisma/adapter-pg` driver adapter
- PostgreSQL

## Local development

Install dependencies:

```bash
npm install
```

Start a local Postgres database (no Docker or account needed — this uses Prisma's built-in local dev database):

```bash
npx prisma dev -d
```

This prints a `DATABASE_URL` — it's already set up in `.env` for this project. If you ever need to restart it after a reboot, just run the command above again (`npx prisma dev ls` shows what's running).

Sync the database schema:

```bash
npx prisma db push
```

Run the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying for free (so the whole family can use it on their phones)

This app needs a real, always-on Postgres database in production (not the local dev one above). Recommended free combo: **Neon** (Postgres) + **Vercel** (hosting).

1. **Create a free Neon project** at [neon.tech](https://neon.tech) and copy its connection string (starts with `postgresql://...`).
2. **Push this project to GitHub** (a new repo).
3. **Import the repo into Vercel** at [vercel.com/new](https://vercel.com/new).
4. In the Vercel project's **Settings → Environment Variables**, add `DATABASE_URL` with the Neon connection string.
5. Before (or after) the first deploy, sync the schema to Neon once from your machine:
   ```bash
   DATABASE_URL="<your Neon connection string>" npx prisma db push
   ```
   (On Windows PowerShell: `$env:DATABASE_URL="<your Neon connection string>"; npx prisma db push`)
6. Deploy. Every family member can now open the Vercel URL from their phone and pick their name.

Note: `.env`/`.env.local` files are gitignored on purpose — never commit real database credentials. Set them directly in Vercel's dashboard instead.
