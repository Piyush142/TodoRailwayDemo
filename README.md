# TodoRailwayDemo

A modern todo app built with Next.js, React, PostgreSQL, Prisma, drag-and-drop reordering, and GSAP animations.

## Features

- Add, complete, delete, and reorder todos
- Drag-and-drop sorting with persistence
- Strikethrough styling for completed tasks
- Animated list interactions (GSAP)

## Local setup

```bash
# Start Postgres (Docker)
docker compose up -d

# Apply database migrations
npx prisma migrate dev

# Start the app
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env` and set:

```env
DATABASE_URL="postgresql://todoapp:todoapp@127.0.0.1:5434/todoapp?schema=public"
```

Port `5434` avoids conflicts if you already have Postgres running locally on `5432`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — ESLint
