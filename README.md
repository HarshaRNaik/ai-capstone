# AI-Assisted Software Engineering Capstone

A full-stack TypeScript application built to study and demonstrate how AI coding assistants integrate into real software engineering workflows — from scaffolding and implementation through testing, review, and deployment.

## Overview

This capstone explores a practical question: **how can AI tools accelerate development without sacrificing code quality, maintainability, or engineering judgment?**

The project documents the end-to-end lifecycle of building a production-style web application with human–AI collaboration. Every phase — architecture decisions, feature implementation, test coverage, and code review — is designed to be observable, reproducible, and evaluable.

## Goals

| Goal | Description |
| --- | --- |
| **Demonstrate AI-assisted workflows** | Use AI tools for planning, scaffolding, implementation, refactoring, and test generation while keeping humans in the review loop. |
| **Build a maintainable full-stack app** | Deliver a TypeScript application with clear separation between client, server, and shared code. |
| **Enforce quality gates** | Maintain linting, type safety, automated tests, and consistent error handling throughout development. |
| **Document engineering decisions** | Capture architecture choices, trade-offs, and AI interaction patterns in `docs/` for future reference. |
| **Evaluate outcomes** | Compare velocity, defect rates, and code quality between AI-assisted and traditional development approaches. |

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
- **PostgreSQL** 15+ (local install or Docker)
- **Git** 2.40+

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd ai-capstone
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your local database URL and any API keys. See `.env.example` for required variables. **Never commit `.env` files.**

### 4. Set up the database

```bash
npm run db:migrate
```

### 5. Start development servers

```bash
npm run dev
```

This starts the Express API and Vite dev server concurrently. Default ports are configured in `.env.example`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start client and server in development mode |
| `npm run build` | Create a production build |
| `npm run test` | Run the test suite |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run db:migrate` | Apply Prisma migrations |

## Project Structure

```
ai-capstone/
├── src/
│   ├── client/          # React frontend (components, hooks, pages, styles)
│   ├── server/          # Express API (routes, controllers, middleware, services)
│   └── shared/          # Types, constants, and utilities shared by client and server
├── tests/               # Cross-cutting integration and E2E tests
├── docs/                # Architecture decisions (ADRs) and design documents
├── prisma/              # Database schema and migrations
├── CLAUDE.md            # AI assistant project guide
├── LICENSE              # MIT License
└── README.md
```

## Development Workflow

1. **Branch** — Create a feature branch from `main` using prefixes: `feature/`, `fix/`, `docs/`, or `refactor/`.
2. **Implement** — Use AI assistants for scaffolding and iteration; always review generated code before committing.
3. **Validate** — Run `npm run lint` and `npm run test` locally before pushing.
4. **Commit** — Follow [Conventional Commits](https://www.conventionalcommits.org/) (see `CLAUDE.md`).
5. **Review** — Open a pull request with a clear summary and test plan.

## AI Assistant Guide

AI coding assistants working in this repository should read [`CLAUDE.md`](CLAUDE.md) before making changes. It defines the tech stack, coding conventions, commit format, and project-specific guidelines.

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.
