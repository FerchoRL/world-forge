# World Forge

Personal full-stack application for structured worldbuilding, character management, and narrative modeling.

World Forge was built as a personal engineering project to strengthen full-stack development skills while applying domain-first architecture and modern software engineering practices from an SDET perspective.

---

## Why I Built It

World Forge serves both as a creative worldbuilding platform and as an engineering playground for experimenting with full-stack architecture, domain modeling, and software quality practices.

Throughout its development, it has helped me strengthen my skills in:

- TypeScript
- React
- Node.js / Express
- MongoDB / Mongoose
- REST API design
- Domain modeling
- Playwright end-to-end testing
- Monorepo architecture

---

## Architecture

World Forge follows a **domain-first architecture**.

The domain layer acts as the source of truth and remains completely independent from infrastructure, user interface, and database concerns.

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/FerchoRL/world-forge.git

cd world-forge
```

The repository is organized into independent applications and shared packages.

Each package contains its own README with installation instructions, requirements, and implementation details.

---

## Repository Structure

```text
world-forge/
├─ packages/
│  └─ domain/       # Shared domain models, types, and contracts
├─ apps/
│  ├─ backend/      # Express REST API
│  └─ frontend/     # React + Vite application
└─ README.md
```

---

## Documentation

- 📦 **Domain Package**
  - Shared business models, contracts, and types.
  - → [`packages/domain/README.md`](./packages/domain/README.md)

- ⚙️ **Backend**
  - Express REST API and MongoDB persistence.
  - → [`apps/backend/README.md`](./apps/backend/README.md)

- 🖥️ **Frontend**
  - React application, UI architecture, and Playwright end-to-end testing.
  - → [`apps/frontend/README.md`](./apps/frontend/README.md)

---

## Main Features

- Character management
- Universe management
- Character lifecycle management
- Shared domain models
- REST API
- React frontend
- End-to-end testing with Playwright

---

## Engineering Practices

World Forge follows modern software engineering practices, including:

- Conventional Commits
- Pull Request workflow
- Monorepo architecture
- Shared domain package
- Environment-based configuration
- Automated end-to-end testing
- Reusable Page Object Model
- Shared test fixtures and test data

---

## Testing Approach

The project includes end-to-end coverage focused on critical user flows such as character creation, editing, filtering, listing, and persistence.

The testing strategy follows an SDET mindset, emphasizing maintainability, reusable Page Objects, fixtures, stable test data, and scalable automation.

---

## Portfolio Note

This project was originally documented in Spanish for personal use.

The public documentation has been rewritten in English to make the project easier to review by international recruiters, hiring managers, and technical interviewers.
