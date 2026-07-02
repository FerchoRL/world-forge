# World Forge

Personal full-stack application for structured worldbuilding, character management, and narrative modeling.

World Forge was built as a personal project to practice full-stack development, domain-first architecture, and test automation from an SDET perspective.

## Why I built it

This project helps me model fictional universes, characters, stories, and narrative relationships in a reusable way.

From a technical perspective, it allowed me to strengthen:

- TypeScript
- React
- Node.js / Express
- MongoDB / Mongoose
- REST API design
- Domain modeling
- Playwright E2E testing
- Monorepo organization

## Architecture

World Forge follows a domain-first approach.

The domain layer is treated as the source of truth and is kept independent from infrastructure, UI, and database concerns.

## Repository structure

```text
world-forge/
├─ packages/
│  └─ domain/       # Shared domain models, types, and contracts
├─ apps/
│  ├─ backend/      # Express API
│  └─ frontend/     # React + Vite UI
└─ README.md
```

## Main features

- Character management
- Universe management
- Status lifecycle handling
- Reusable domain models
- Backend API with Express
- Frontend UI with React
- End-to-end testing with Playwright

## Engineering Practices

World Forge is developed following modern software engineering practices, including:

- Conventional Commits
- Pull Request workflow
- Monorepo architecture
- Shared domain package
- Environment-based configuration
- Automated testing with Playwright

## Testing approach

The project includes E2E coverage focused on critical user flows such as character creation, editing, listing, filtering, and persistence.

Testing is designed from an SDET perspective, prioritizing maintainability, reusable page objects, fixtures, and stable test data.

## Documentation

Each main area of the project has its own README:

- Domain package
- Backend app
- Frontend app

The root README provides the portfolio-level overview.

## Portfolio note

This is a personal project originally documented in Spanish for personal use. The public README is maintained in English to make the project easier to review by international recruiters and technical interviewers.
