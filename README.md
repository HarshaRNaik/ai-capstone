# AI-Assisted Software Engineering Capstone

A capstone project exploring how AI tools can accelerate modern software development while maintaining code quality, test coverage, and maintainable architecture.

## Overview

This repository documents the design, implementation, and evaluation of a full-stack application built with AI-assisted workflows. The goal is to demonstrate effective collaboration between human engineers and AI coding assistants across planning, implementation, testing, and review.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Language | TypeScript |
| Runtime | Node.js (LTS) |
| Backend | Express |
| Frontend | React + Vite |
| Database | PostgreSQL |
| ORM | Prisma |
| Testing | Vitest, React Testing Library |
| Linting | ESLint + Prettier |

## Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL 15+ (or Docker)

## Getting Started

```bash
# Clone the repository
git clone <repository-url>
cd ai-capstone

# Install dependencies (once package.json is added)
npm install

# Copy environment template (once .env.example is added)
cp .env.example .env

# Run development servers (once scripts are configured)
npm run dev
```

## Project Structure

```
ai-capstone/
├── src/
│   ├── client/          # React frontend
│   ├── server/          # Express API
│   └── shared/          # Shared types and utilities
├── tests/               # Integration and E2E tests
├── docs/                # Design docs and ADRs
├── CLAUDE.md            # AI assistant project guide
└── README.md
```

## Development Workflow

1. Create a feature branch from `main`.
2. Use AI assistants for scaffolding, refactors, and test generation.
3. Review all AI-generated code before committing.
4. Run lint and tests locally before opening a pull request.
5. Keep commits small and focused with descriptive messages.

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.
