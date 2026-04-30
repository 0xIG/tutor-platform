# Tutor Platform

A full-stack tutor management platform built with **Angular 21**, **NestJS 11**, **Prisma**, and **PostgreSQL**.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular 21 (standalone components) + Tailwind CSS 4 |
| Backend | NestJS 11 + Prisma ORM |
| Database | PostgreSQL 17 |
| Monorepo | Turborepo + pnpm workspaces |
| Auth | JWT (access + refresh tokens) |
| Testing | Jest + Angular TestBed + supertest |

## Getting Started

### Prerequisites
- Node.js 22+
- pnpm 10
- Docker (for PostgreSQL)

### Setup

```bash
# Install dependencies
pnpm install

# Start PostgreSQL
docker compose up -d

# Copy environment config
cp apps/api/.env.example apps/api/.env

# Run database migrations
pnpm db:migrate

# Start both apps in dev mode
pnpm dev
```

### Apps

| App | Port | Description |
|-----|------|-------------|
| `apps/api` | 3000 | NestJS REST API |
| `apps/web` | 4200 | Angular SPA |

### Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all apps in development mode |
| `pnpm build` | Build all apps for production |
| `pnpm test` | Run all tests |
| `pnpm lint` | Lint all apps |
| `pnpm format` | Format code with Prettier |
| `pnpm db:migrate` | Run Prisma migrations |
| `pnpm db:generate` | Regenerate Prisma client |
| `pnpm db:studio` | Open Prisma Studio |

## Project Structure

```
tutor-platform/
├── apps/
│   ├── api/                  # NestJS backend
│   │   ├── prisma/           # Schema, migrations, seed
│   │   └── src/
│   │       ├── auth/         # JWT auth module
│   │       ├── users/        # User management
│   │       ├── students/     # Student CRUD
│   │       ├── lessons/      # Lesson scheduling
│   │       ├── materials/    # Study resources
│   │       ├── homework/     # Assignments
│   │       ├── analytics/    # Progress tracking
│   │       └── common/       # Shared guards, decorators, pipes
│   └── web/                  # Angular frontend
│       └── src/app/
│           ├── auth/         # Login/Register
│           ├── dashboard/    # Tutor dashboard
│           ├── students/     # Student views
│           ├── lessons/      # Lesson calendar
│           ├── materials/    # Resource library
│           ├── homework/     # Assignment management
│           └── analytics/    # Progress charts
├── packages/
│   └── shared-types/         # Shared TypeScript interfaces
├── .opencode/
│   └── skills/               # AI agent skills
└── docker-compose.yml
```

## Architecture

- **Role-based access**: Tutor, Student, Admin roles with JWT guards
- **Tutor-scoped data**: Every query is scoped to the authenticated tutor
- **Lazy-loaded routes**: All Angular routes use `loadComponent`
- **Shared types**: DTOs and interfaces shared between frontend and backend via `@tutor/shared-types`

## OpenCode Skills

This repo includes agent skills for AI-assisted development:

- `angular-dev` — Angular 21, Tailwind, signals, RxJS patterns
- `nestjs-api` — NestJS modules, DTOs, guards, Prisma integration
- `prisma-db` — Schema design, migrations, query patterns
- `jasmine-testing` — Jest, TestBed, supertest, mock conventions

## License

ISC
