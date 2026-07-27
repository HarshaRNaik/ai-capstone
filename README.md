# AI-Assisted Software Engineering Capstone

A full-stack TypeScript application built to study and demonstrate how AI coding assistants integrate into real software engineering workflows — from scaffolding and implementation through testing, review, and deployment.

## Overview

This capstone explores a practical question: **how can AI tools accelerate development without sacrificing code quality, maintainability, or engineering judgment?**

The project documents the end-to-end lifecycle of building a production-style web application with human–AI collaboration. Every phase — architecture decisions, feature implementation, test coverage, and code review — is designed to be observable, reproducible, and evaluable.

## Case Studies & Research

This capstone includes research exploring how AI coding assistants work. The case studies document methodology, findings, and practical insights for developers.

- **[Prompt Engineering Capstone: How Prompt Quality Affects AI-Generated Code](./CASE_STUDY.md)**
  - Comparative analysis of vague vs. detailed prompts across Claude and ChatGPT
  - Tests validation, accessibility, error handling, and user feedback
  - Demonstrates rigorous methodology for evaluating AI tools
  - Branches: [`vague-version`](../../tree/vague-version) | [`detailed-version`](../../tree/detailed-version)

## Goals

| Goal | Description |
| --- | --- |
| **Demonstrate AI-assisted workflows** | Use AI tools for planning, scaffolding, implementation, refactoring, and test generation while keeping humans in the review loop. |
| **Build a maintainable full-stack app** | Deliver a TypeScript application with clear separation between client, server, and shared code. |
| **Enforce quality gates** | Maintain linting, type safety, automated tests, and consistent error handling throughout development. |
| **Document engineering decisions** | Capture architecture choices, trade-offs, and AI interaction patterns in `docs/` for future reference. |
| **Evaluate outcomes** | Compare velocity, defect rates, and code quality between AI-assisted and traditional development approaches. |

## Features

The project is in early scaffolding. Current and planned capabilities:

| Status | Feature | Description |
| --- | --- | --- |
| ✅ | **Project foundation** | Repository structure, documentation, and a runnable Node.js entry point |
| ✅ | **AI workflow guide** | [`CLAUDE.md`](CLAUDE.md) with coding conventions, commit standards, and assistant instructions |
| 🔜 | **RESTful API** | Express backend with Zod-validated endpoints and consistent error responses |
| 🔜 | **React frontend** | Vite-powered SPA with component-based UI and shared types |
| 🔜 | **Database layer** | PostgreSQL persistence via Prisma with migration-based schema management |
| 🔜 | **Automated testing** | Vitest unit/integration tests and React Testing Library component tests |
| 🔜 | **Quality tooling** | ESLint, Prettier, and CI checks on every pull request |
| 🔜 | **Engineering docs** | Architecture decision records (ADRs) and AI interaction logs in `docs/` |

## Tech Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Language | TypeScript (strict) | End-to-end type safety |
| Runtime | Node.js 20+ (LTS) | Server and tooling |
| Backend | Express | RESTful API |
| Frontend | React 18+ with Vite | SPA with fast dev experience |
| Database | PostgreSQL | Relational data store |
| ORM | Prisma | Schema management and queries |
| Validation | Zod | Runtime request/response validation |
| Testing | Vitest, React Testing Library | Unit, integration, and component tests |
| Linting | ESLint + Prettier | Code quality and formatting |

## Prerequisites

- **Node.js** 20 or later ([nodejs.org](https://nodejs.org))
- **npm** 10 or later (bundled with Node.js)
- **Git** 2.40+

> PostgreSQL and other stack dependencies will be required once the full application is scaffolded.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd ai-capstone
```

### 2. Run the application

```bash
npm start
```

Or run the entry point directly:

```bash
node src/index.js
```

You should see:

```
AI Capstone application started.
Node.js v20.x.x
Ready for development.
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the application entry point (`src/index.js`) |

Additional scripts (`dev`, `build`, `test`, `lint`, `format`, `db:migrate`) will be added as the full stack is implemented.

## Project Structure

```
ai-capstone/
├── src/
│   └── index.js         # Application entry point
├── package.json         # Project metadata and scripts
├── CLAUDE.md            # AI assistant project guide
├── LICENSE              # MIT License
└── README.md
```

Planned layout as the project grows:

```
src/
├── client/              # React frontend (components, hooks, pages, styles)
├── server/              # Express API (routes, controllers, middleware, services)
└── shared/              # Types, constants, and utilities shared by client and server
tests/                   # Cross-cutting integration and E2E tests
docs/                    # Architecture decisions (ADRs) and design documents
prisma/                  # Database schema and migrations
```

## Development Workflow

1. **Branch** — Create a feature branch from `main` using prefixes: `feature/`, `fix/`, `docs/`, or `refactor/`.
2. **Implement** — Use AI assistants for scaffolding and iteration; always review generated code before committing.
3. **Validate** — Run `npm run lint` and `npm run test` locally before pushing.
4. **Commit** — Follow [Conventional Commits](https://www.conventionalcommits.org/) (see `CLAUDE.md`).
5. **Review** — Open a pull request with a clear summary and test plan.

## Contributing

Contributions are welcome. This project is designed as a learning capstone, so clear communication and small, reviewable changes are preferred.

### Getting involved

1. Fork the repository and clone your fork locally.
2. Create a branch from `main` (e.g. `feature/add-health-endpoint`).
3. Make your changes and verify the app runs with `npm start`.
4. Push your branch and open a pull request against `main`.

### Pull request guidelines

- Keep PRs focused on a single logical change.
- Write a clear summary explaining **what** changed and **why**.
- Include a test plan (steps to verify the change works).
- Follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages — see [`CLAUDE.md`](CLAUDE.md) for examples.
- Review all AI-generated code before submitting; treat it as a draft, not finished work.

### Code standards

Read [`CLAUDE.md`](CLAUDE.md) before contributing. It covers TypeScript conventions, project layout, error handling, testing expectations, and AI assistant guidelines.

### Reporting issues

Open an issue with:

- A clear title and description of the problem or proposal
- Steps to reproduce (for bugs)
- Expected vs. actual behavior
- Your environment (OS, Node.js version)

## Future Roadmap

Planned milestones as the project evolves from scaffold to production-ready application:

### Phase 1 — Foundation

- [ ] TypeScript migration and project tooling (ESLint, Prettier, Vitest)
- [ ] Express API with health endpoint and Zod request validation
- [ ] PostgreSQL + Prisma schema with initial migrations
- [ ] Environment configuration via `.env.example`

### Phase 2 — Core Application

- [ ] React + Vite frontend with shared types in `src/shared/`
- [ ] RESTful CRUD endpoints with consistent error handling
- [ ] Unit and integration test coverage for API and services
- [ ] Architecture decision records in `docs/`

### Phase 3 — Quality and Collaboration

- [ ] GitHub Actions CI pipeline (lint, test, build)
- [ ] Docker Compose for local development
- [ ] Pull request templates and contribution docs
- [ ] AI-assisted development benchmarks and evaluation logs

### Phase 4 — Production Readiness

- [ ] Authentication (registration, login, JWT or sessions)
- [ ] OpenAPI documentation and API versioning
- [ ] E2E tests with Playwright
- [ ] Structured logging, health/readiness endpoints, and deployment pipeline

## AI Assistant Guide

AI coding assistants working in this repository should read [`CLAUDE.md`](CLAUDE.md) before making changes. It defines the tech stack, coding conventions, commit format, and project-specific guidelines.

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.
