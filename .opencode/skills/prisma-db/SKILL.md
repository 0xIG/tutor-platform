---
name: prisma-db
description: Prisma ORM patterns — schema design, migrations, query optimization, transactions, relation handling, and seeding for PostgreSQL.
compatibility: opencode
metadata:
  orm: prisma
  database: postgresql
---

## Schema conventions
- Model names are PascalCase singular (`User`, `Student`, `Lesson`)
- Field names are camelCase
- Use `@default(now())` for createdAt timestamps
- Use `@updatedAt` for updatedAt timestamps
- Enums are PascalCase with UPPER_SNAKE_CASE values
- Relations use explicit names to avoid ambiguity (e.g., `@relation("TutorStudents")`)
- Arrays use native PostgreSQL arrays: `String[]`

## Migration workflow
```bash
pnpm db:migrate  # prisma migrate dev -- creates and applies migration
pnpm db:generate # prisma generate -- regenerates client after schema changes
pnpm db:studio   # prisma studio -- opens GUI browser
```
- Always run `prisma generate` after schema changes
- Commit migration files to git — never edit them manually
- Use `prisma migrate deploy` in production (not `dev`)

## Query patterns
- Use `include` for eager-loading relations, `select` for partial queries
- Filter with `where: { tutorId: userId }` for tutor-scoped data
- Paginate with `skip`/`take` (prefer cursor-based for large datasets)
- Use Prisma transactions (`prisma.$transaction`) for operations affecting multiple tables
- Type imports: `import { Prisma } from '@prisma/client'` for delegate types

## Seeding
- Seed file at `apps/api/prisma/seed.ts`
- Use `prisma.seed` in package.json to run
- Seed development data only — never production

## Performance
- Use `$queryRaw` / `$executeRaw` only as last resort
- Batch operations with `createMany`, `updateMany`, `deleteMany`
- Index frequently queried columns (especially foreign keys)
