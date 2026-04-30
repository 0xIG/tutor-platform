---
name: nestjs-api
description: NestJS server-side development — modules, controllers, DTOs, guards, Prisma integration, validation pipes, JWT authentication, and supertest e2e testing.
compatibility: opencode
metadata:
  framework: nestjs
  version: "11"
---

## Stack
- NestJS 11 with Express adapter
- Prisma ORM for database access
- class-validator + class-transformer for DTO validation
- Passport + @nestjs/jwt for authentication
- bcryptjs for password hashing

## Module structure
Each domain feature follows this structure inside `src/<domain>/`:
```
<domain>/
├── <domain>.module.ts
├── <domain>.controller.ts
├── <domain>.service.ts
├── dto/
│   ├── create-<domain>.dto.ts
│   └── update-<domain>.dto.ts
└── <domain>.controller.spec.ts
```

## Controller conventions
- Routes use `@Controller('<plural>')` (e.g., `@Controller('students')`)
- Use `@UseGuards(AuthGuard('jwt'))` on protected routes
- Use `@UseGuards(RolesGuard)` + `@Roles('TUTOR')` for role-based access
- Return DTOs, never Prisma entities directly (use class-transformer)
- Validate inputs with `@UsePipes(new ValidationPipe())` or global pipe

## Service conventions
- PrismaService is injected and used for all DB operations
- Services handle business logic; controllers handle HTTP concerns only
- Use proper error handling with NestJS exceptions (`NotFoundException`, `ForbiddenException`, etc.)
- Tutor-scoped queries always filter by `tutorId` from the authenticated user

## DTO conventions
- DTOs use class-validator decorators (`@IsString()`, `@IsEmail()`, `@IsOptional()`, `@IsEnum()`)
- Separate DTOs for create vs update (update fields are all optional)
- DTO fields match shared-types exactly

## Auth conventions
- JWT strategy extracts user from token
- `@CurrentUser()` custom decorator gets the authenticated user
- Role guard checks `user.role` against required roles
- Password hashing uses bcryptjs with salt rounds 10

## Testing
- Unit tests: `Test.createTestingModule` with mocked services
- E2E tests: `supertest` + `Test.createTestingModule` with real app module
- Use Prisma test helpers or SQLite in-memory for isolated tests
