# AGENTS.md — Tutor Platform

## Project Overview

A full-stack tutor management platform. Tutors manage students, schedule lessons, share materials, assign homework, and track progress.

## Tech Stack

- **Monorepo**: Turborepo + pnpm workspaces
- **Frontend**: Angular 21 (standalone components), Tailwind CSS 4, TypeScript strict
- **Backend**: NestJS 11, Express, Prisma ORM
- **Database**: PostgreSQL 17 (Docker)
- **Auth**: JWT (access + refresh tokens), Passport
- **Testing**: Jest, Angular TestBed, supertest
- **Validation**: class-validator + class-transformer

## Code Conventions

### TypeScript
- Strict mode enabled everywhere
- No `any` — prefer `unknown` or proper types
- Use `interface` for DTOs, `type` for unions/enum-like types
- Path alias: `@tutor/shared-types` resolves to `packages/shared-types/src`

### Angular
- All components are **standalone** (no NgModules)
- Lazy-loaded routes use `default export`
- Services use `providedIn: 'root'`
- Prefer `inject()` over constructor DI
- Use Tailwind utility classes for all styling
- Route paths are kebab-case

### NestJS
- Each domain has: `module`, `controller`, `service`, `dto/` folder
- Controllers use `@UseGuards(AuthGuard('jwt'))` and `@Roles()` decorator
- Services handle business logic, controllers handle HTTP
- Always filter queries by `tutorId` for data isolation
- DTOs use class-validator decorators — separate create vs update DTOs

### Prisma
- Model names: PascalCase singular (`User`, `Student`, `Lesson`)
- Enums: UPPER_SNAKE_CASE values
- Timestamps: `createdAt @default(now())`, `updatedAt @updatedAt`
- Relations: always use explicit relation names
- Migrations are committed to git — never edited manually

### Testing
- Test files are `*.spec.ts` co-located with source
- E2E tests in `apps/api/test/` (supertest)
- Mock Prisma with `jest.fn().mockResolvedValue()`
- Mock HTTP with `HttpTestingController`

## Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all apps |
| `pnpm build` | Build all apps |
| `pnpm test` | Run all tests |
| `pnpm lint` | Lint all apps |
| `pnpm format` | Format code |
| `pnpm db:migrate` | Run DB migrations |
| `pnpm db:studio` | Open Prisma Studio |

## Environment Variables

```
DATABASE_URL=postgresql://tutor:tutor_pass@localhost:5432/tutor_platform
JWT_SECRET=<secret>
JWT_REFRESH_SECRET=<secret>
```

## Agent Skills

Load skills via the `/skill` command for context-specific guidance:
- `angular-dev` — Angular patterns and conventions
- `nestjs-api` — NestJS patterns and conventions
- `prisma-db` — Prisma schema and query patterns
- `jasmine-testing` — Testing patterns and conventions
