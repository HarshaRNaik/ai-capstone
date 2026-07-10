# AI Capstone — Project Guide for AI Assistants

This file gives AI coding assistants the context needed to work effectively in this repository.

## Project Summary

An AI-assisted software engineering capstone: a full-stack TypeScript application used to study and demonstrate how AI tools fit into real development workflows — from scaffolding and implementation through testing and code review.

## Tech Stack

- **Language:** TypeScript (strict mode)
- **Runtime:** Node.js 20+ (LTS)
- **Backend:** Express with RESTful API design
- **Frontend:** React 18+ with Vite
- **Database:** PostgreSQL with Prisma ORM
- **Validation:** Zod for runtime schema validation
- **Testing:** Vitest (unit/integration), React Testing Library (components)
- **Linting/Formatting:** ESLint + Prettier

## Directory Layout

```
src/
├── client/          # React app (components, hooks, pages, styles)
├── server/          # Express app (routes, controllers, middleware, services)
└── shared/          # Types, constants, and utilities used by both sides
tests/               # Cross-cutting integration and E2E tests
docs/                # Architecture decisions and design documents
```

## Coding Conventions

### TypeScript

- Enable strict mode; avoid `any` — use `unknown` and narrow with type guards.
- Prefer `interface` for object shapes; use `type` for unions, intersections, and mapped types.
- Export types alongside the modules that define them.
- Use named exports; avoid default exports except for React page components.

### Naming

- **Files:** `kebab-case.ts` for modules, `PascalCase.tsx` for React components.
- **Variables/functions:** `camelCase`.
- **Constants:** `SCREAMING_SNAKE_CASE` for true constants; `camelCase` for config objects.
- **Types/interfaces:** `PascalCase`, no `I` prefix.

### Functions and Modules

- Keep functions small and single-purpose.
- Prefer pure functions where possible; isolate side effects in service layers.
- Use early returns to reduce nesting.
- Do not add abstractions until a pattern repeats at least twice.

### React

- Functional components with hooks only — no class components.
- Colocate component-specific hooks and types with the component.
- Extract reusable logic into custom hooks under `hooks/`.
- Use semantic HTML and accessible patterns (labels, ARIA where needed).

### Backend (Express)

- Route handlers stay thin — delegate to service functions.
- Validate all request input with Zod schemas before processing.
- Return consistent JSON error shapes: `{ error: string, details?: unknown }`.
- Use middleware for cross-cutting concerns (auth, logging, error handling).

### Database (Prisma)

- Schema changes go through Prisma migrations — never edit the database manually.
- Keep business logic out of route handlers; query through service functions.

## Testing

- Write tests for business logic, API endpoints, and non-trivial UI behavior.
- Test file naming: `*.test.ts` or `*.test.tsx`, colocated or under `tests/`.
- Prefer testing behavior over implementation details.
- Mock external services (database, APIs) in unit tests; use a test database for integration tests.

## Error Handling

- Never swallow errors silently.
- Log errors with enough context for debugging (request ID, user action, stack trace in dev).
- Return user-safe messages in API responses; keep internal details in server logs.

## Git and Commits

- Branch naming: `feature/`, `fix/`, `docs/`, `refactor/` prefixes.
- Commit messages: imperative mood, concise subject line (< 72 chars).
  - Examples: `Add user registration endpoint`, `Fix pagination off-by-one error`
- One logical change per commit.

## AI-Assisted Development Guidelines

When generating or modifying code in this project:

1. **Read before writing** — inspect existing files to match conventions.
2. **Minimize scope** — change only what the task requires.
3. **No secrets** — never commit API keys, tokens, or credentials.
4. **Review generated code** — treat AI output as a draft requiring human review.
5. **Run checks** — lint and test after substantive changes.
6. **Document non-obvious decisions** — add brief comments or ADR entries when trade-offs matter.

## Environment Variables

Sensitive configuration lives in `.env` (gitignored). Reference `.env.example` for required keys. Never hardcode secrets in source files.

## Commands (once configured)

```bash
npm run dev          # Start dev servers (client + server)
npm run build        # Production build
npm run test         # Run test suite
npm run lint         # ESLint check
npm run format       # Prettier format
npm run db:migrate   # Run Prisma migrations
```
