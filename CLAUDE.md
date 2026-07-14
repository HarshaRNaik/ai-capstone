# AI Capstone — Project Guide for AI Assistants

This file gives AI coding assistants the context needed to work effectively in this repository.

## Project Summary

An AI-assisted software engineering capstone: a full-stack TypeScript application used to study and demonstrate how AI tools fit into real development workflows — from scaffolding and implementation through testing and code review.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Language | TypeScript (strict mode) |
| Runtime | Node.js 20+ (LTS) |
| Backend | Express with RESTful API design |
| Frontend | React 18+ with Vite |
| Database | PostgreSQL with Prisma ORM |
| Validation | Zod for runtime schema validation |
| Testing | Vitest (unit/integration), React Testing Library (components) |
| Linting/Formatting | ESLint + Prettier |

## Directory Layout

```
src/
├── client/          # React app (components, hooks, pages, styles)
├── server/          # Express app (routes, controllers, middleware, services)
└── shared/          # Types, constants, and utilities used by both sides
tests/               # Cross-cutting integration and E2E tests
docs/                # Architecture decisions and design documents
prisma/              # Database schema and migrations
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

### Testing

- Write tests for business logic, API endpoints, and non-trivial UI behavior.
- Test file naming: `*.test.ts` or `*.test.tsx`, colocated or under `tests/`.
- Prefer testing behavior over implementation details.
- Mock external services (database, APIs) in unit tests; use a test database for integration tests.

### Error Handling

- Never swallow errors silently.
- Log errors with enough context for debugging (request ID, user action, stack trace in dev).
- Return user-safe messages in API responses; keep internal details in server logs.

## Git Conventions

### Branch Naming

Use descriptive prefixes:

| Prefix | Use case |
| --- | --- |
| `feature/` | New functionality |
| `fix/` | Bug fixes |
| `docs/` | Documentation only |
| `refactor/` | Code restructuring without behavior change |
| `test/` | Test additions or fixes |
| `chore/` | Tooling, dependencies, CI |

Examples: `feature/user-auth`, `fix/pagination-offset`, `docs/api-reference`

### Conventional Commits

All commit messages follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

**Types:**

| Type | When to use |
| --- | --- |
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only |
| `style` | Formatting, missing semicolons (no logic change) |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `test` | Adding or correcting tests |
| `chore` | Maintenance, dependencies, tooling |
| `perf` | Performance improvement |
| `ci` | CI/CD configuration changes |

**Rules:**

- Use imperative mood in the subject: `Add user endpoint`, not `Added` or `Adds`.
- Keep the subject line under 72 characters.
- Do not capitalize the first letter after the type prefix.
- No trailing period on the subject line.
- One logical change per commit.

**Examples:**

```
feat(auth): add JWT login endpoint
fix(api): correct pagination off-by-one error
docs: update setup instructions in README
refactor(server): extract user service from route handler
test(auth): add unit tests for token validation
chore(deps): upgrade vitest to v2
```

**Breaking changes** — append `!` after the type/scope or add a `BREAKING CHANGE:` footer:

```
feat(api)!: rename /users to /accounts

BREAKING CHANGE: the /users endpoint has been renamed to /accounts
```

## AI Assistant Instructions

When generating or modifying code in this project, follow these rules:

### Before Writing Code

1. **Read before writing** — inspect existing files to match conventions, imports, and patterns.
2. **Understand scope** — clarify what the task requires; do not expand beyond it.
3. **Check dependencies** — use libraries already in the project; do not add new ones without justification.

### While Writing Code

4. **Minimize scope** — change only what the task requires; avoid drive-by refactors.
5. **Match existing style** — naming, file structure, error shapes, and test patterns must be consistent.
6. **No secrets** — never commit API keys, tokens, or credentials; use environment variables.
7. **Validate inputs** — use Zod schemas on all API boundaries.
8. **Handle errors explicitly** — no silent catches; log with context, return safe messages to clients.

### After Writing Code

9. **Review generated code** — treat AI output as a draft requiring human review.
10. **Run checks** — lint and test after substantive changes (`npm run lint`, `npm run test`).
11. **Document non-obvious decisions** — add brief comments or ADR entries in `docs/` when trade-offs matter.

### What Not to Do

- Do not edit the database directly — use Prisma migrations.
- Do not add abstractions for one-time use.
- Do not create commits unless explicitly asked.
- Do not push to remote unless explicitly asked.
- Do not skip type safety (`any`, unchecked casts) to save time.

## Environment Variables

Sensitive configuration lives in `.env` (gitignored). Reference `.env.example` for required keys. Never hardcode secrets in source files.

## Commands

```bash
npm run dev          # Start dev servers (client + server)
npm run build        # Production build
npm run test         # Run test suite
npm run lint         # ESLint check
npm run format       # Prettier format
npm run db:migrate   # Run Prisma migrations
```
## Project Rules

1. All forms must include input validation before allowing submission.

2. Every input field must have a visible label and follow basic accessibility practices.

3. AI-generated code must be reviewed and verified before being committed.

4. Handle common edge cases such as empty fields and invalid email formats.

5. Use clear and consistent HTML structure to improve readability and maintainability.