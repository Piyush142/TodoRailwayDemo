# TodoRailwayDemo

A modern todo app built with Next.js, React, PostgreSQL, Prisma, drag-and-drop reordering, and GSAP animations.

## Features

- Add, complete, delete, and reorder todos
- Drag-and-drop sorting with persistence
- Strikethrough styling for completed tasks
- Animated list interactions (GSAP)

## Local development (host + Postgres in Docker)

```bash
cp .env.example .env

# Postgres only on port 5434 (avoids conflict with local Postgres on 5432)
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d postgres

npx prisma migrate dev
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Docker production stack (EC2 / VPS)

Runs **both** the Next.js app and Postgres in Docker. Migrations run automatically on container start.

### 1. On your EC2 instance

```bash
# Install Docker + Docker Compose plugin (Amazon Linux 2023 example)
sudo yum update -y
sudo yum install -y docker
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
# Log out and back in so group membership applies

# Clone and configure
git clone git@github.com:Piyush142/TodoRailwayDemo.git
cd TodoRailwayDemo
cp .env.production.example .env
# Edit .env — set a strong POSTGRES_PASSWORD
```

### 2. Open security group port

Allow inbound **TCP 3000** (or 80/443 if you add nginx in front).

### 3. Build and start

```bash
docker compose up -d --build
```

App: `http://<EC2_PUBLIC_IP>:3000`

### Useful commands

```bash
docker compose logs -f app
docker compose ps
docker compose down
docker compose up -d --build   # rebuild after code changes
```

## Environment files

| File | Purpose |
|------|---------|
| `.env.example` | Local dev (`npm run dev`) |
| `.env.production.example` | Docker production on EC2 |

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — run production server (without Docker)
- `npm run lint` — ESLint
- `npm run db:migrate` — apply migrations (`prisma migrate deploy`)
- `npm run db:generate` — regenerate Prisma client
