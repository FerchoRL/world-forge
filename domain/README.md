# Domain

The `domain` package contains the core business model of World Forge.

It defines the language, concepts, and contracts shared across the application while remaining completely independent from frameworks, infrastructure, and external services.

The package follows a domain-first approach, allowing the business model to evolve independently from the backend, frontend, or persistence layer.

---

## Purpose

The domain package is responsible for:

- Defining the core entities of the application.
- Modeling relationships between business concepts.
- Providing shared types and value objects.
- Declaring contracts that infrastructure must implement.

The domain acts as the single source of truth for the entire application.

---

## How the Domain is Shared

The domain package is shared across the frontend and backend through a TypeScript path alias.

```text
@world-forge/domain
        │
        ▼
domain/index.ts
```

Rather than being built and published as an independent package, the domain source code is compiled together with the application that imports it.

This approach keeps the project simple while ensuring both applications share the exact same business models, types, and contracts.

---

## Consumption Flow

```text
Frontend
        \
         \
          @world-forge/domain
         /
        /
Backend

↓

TypeScript Path Alias

↓

domain/index.ts
```

Both applications import the same source code, ensuring a single source of truth for the business model.

## Package Structure

| Directory | Responsibility |
| --------- | --------------- |
| `models/` | Core domain entities and business models. |
| `types/` | Shared types, unions, enums, and reusable definitions. |
| `contracts/` | Interfaces that define how the domain communicates with infrastructure without depending on concrete implementations. |

---

## Design Principles

The domain layer intentionally avoids dependencies on infrastructure or presentation technologies.

Examples of what does **not** belong in this package include:

- Express
- React
- MongoDB / Mongoose
- HTTP clients
- UI logic
- Database implementations
- Global application state
- Side effects

Keeping these concerns outside the domain helps maintain a clear separation of responsibilities and improves long-term maintainability.

---

## Usage

The package is consumed by multiple applications within the monorepo, including:

- `apps/backend`
- `apps/frontend`

The domain is not intended to run as a standalone application. Instead, it is compiled together with the application that imports it.

---

## Guiding Principle

Whenever a piece of code depends on infrastructure concerns such as HTTP, databases, user interfaces, or application state, it should remain outside the domain layer.

The domain should contain only business concepts and business rules.
