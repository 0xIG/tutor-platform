---
name: jasmine-testing
description: Testing conventions for Angular TestBed, NestJS supertest e2e, Jest configuration, mock patterns, and coverage expectations.
compatibility: opencode
metadata:
  framework: jest
  type: full-stack
---

## General conventions
- Test runner: Jest 29
- Test files: `*.spec.ts` co-located with the source file they test
- E2E test files: `apps/api/test/*.e2e-spec.ts` or `apps/web/src/**/*.e2e-spec.ts`
- Naming: `describe('ServiceName', ...)` / `it('should do something', ...)`
- Aim for >80% coverage on services, >60% overall

## Angular testing (TestBed)
- Use `TestBed.configureTestingModule` with `standalone: true` components
- Mock services with `{ provide: MyService, useValue: mockService }`
- Test components in isolation — shallow rendering
- Use `HttpTestingController` to mock HTTP calls
- DOM assertions via `fixture.nativeElement.querySelector`

## NestJS testing (Unit)
- Use `Test.createTestingModule({ providers: [Service, mock] })`
- Mock PrismaService with a jest mock object
- Test service methods with arranged fixtures
- Verify exception cases (notFound, forbidden, badRequest)

## NestJS E2E testing
- Use `supertest` with the NestJS test app
- Full app module with real database (use test database or in-memory SQLite)
- Seed data before tests, clean up after
- Test full request-response cycle: auth, validation, response shape

## Mock patterns
- Prisma mocks: `jest.fn().mockResolvedValue(mockData)`
- HTTP mocks: `HttpTestingController.expectOne('/api/...')`
- Timer mocks: `jest.useFakeTimers()` for date-related logic
