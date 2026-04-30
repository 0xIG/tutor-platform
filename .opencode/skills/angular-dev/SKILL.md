---
name: angular-dev
description: Angular 21+ development patterns — standalone components, signals, RxJS, dependency injection, Tailwind utility-first CSS, lazy-loaded routes, and Angular testing with TestBed.
compatibility: opencode
metadata:
  framework: angular
  version: "21"
---

## Stack
- Angular 21 with standalone components (no NgModules)
- Tailwind CSS v4 for styling (utility-first, no component library)
- RxJS for reactive state and HTTP communication
- TypeScript strict mode

## Component conventions
- Use `default export` for lazy-loaded route components
- Use named exports for shared/reusable components
- Prefer `inject()` function over constructor DI
- Use signals (`signal`, `computed`, `input`, `output`) for local state
- Keep components small — extract logic into services
- Templates inline via `template:` when under 20 lines; use `templateUrl:` otherwise
- Styles inline via `styles:` or use Tailwind utility classes directly in templates

## Route conventions
- All routes use `loadComponent` for lazy loading
- Route paths are kebab-case: `/students`, `/students/:id`
- Auth guards are implemented as functional guards (`() => inject(AuthService)`)

## Tailwind conventions
- Use Tailwind utility classes for all styling — no custom CSS files per component
- Layout: `flex`, `grid`, `min-h-screen`, responsive prefixes (`md:`, `lg:`)
- Colors: use Tailwind's built-in palette (`bg-white`, `text-gray-900`, `bg-blue-600`)
- Spacing: consistent `p-4`, `p-6`, `p-8`, `gap-4`, `gap-6`

## Service conventions
- Services are `@Injectable({ providedIn: 'root' })` and never imported via `providers` unless scoped
- HTTP calls go through dedicated services that return typed Observables
- Use `HttpClient` with strongly typed generics

## Testing
- Use `TestBed.configureTestingModule` for unit tests
- Mock HTTP with `HttpTestingController`
- Use `jest` as the test runner
