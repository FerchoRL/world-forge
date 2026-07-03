# Backend

The backend is the REST API of **World Forge**.

It exposes the application services through Express while keeping business rules centralized in the shared `domain` package.

The backend follows a layered architecture where the domain defines the business model and the infrastructure layer provides concrete implementations such as MongoDB persistence.

---

## Responsibilities

The backend is responsible for:

- Exposing REST endpoints.
- Coordinating application services.
- Persisting domain entities.
- Managing infrastructure concerns.
- Consuming the shared `domain` package.

Business rules remain independent from infrastructure and are shared across the application.

---

## Technology Stack

- Node.js
- Express
- TypeScript
- MongoDB Atlas
- Mongoose
- dotenv
- cors
- tsx

---

## Architecture

The backend follows a layered architecture.

```text
HTTP Request
      │
Controllers
      │
Application Services
      │
Shared Domain
      │
Repository Contracts
      │
MongoDB Infrastructure
```

Responsibilities are clearly separated:

- **Domain** defines the business model.
- **Application** coordinates use cases.
- **Infrastructure** implements persistence.
- **Controllers** expose HTTP endpoints.

---

## Prerequisites

Before running the backend locally, make sure you have:

- Node.js 22 or later
- npm 10 or later
- Git
- MongoDB Atlas account (or a local MongoDB instance)
- The complete World Forge repository

The backend depends on the shared `packages/domain` package, therefore the repository should be cloned entirely.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/FerchoRL/world-forge.git

cd world-forge
```

### 2. Install dependencies

```bash
cd apps/backend

npm install
```

### 3. Create the environment files

Create the following files:

```text
apps/backend/.env
apps/backend/.env.test
```

Example development configuration:

```env
PORT=3001

DNS_SERVERS=8.8.8.8,1.1.1.1

MONGO_URI=mongodb+srv://<USER>:<PASSWORD>@<CLUSTER>/worldforge
```

Example testing configuration:

```env
PORT=3002

DNS_SERVERS=8.8.8.8,1.1.1.1

MONGO_URI=mongodb+srv://<USER>:<PASSWORD>@<CLUSTER>/worldforge_test
```

Optional MongoDB timeout settings:

```env
MONGO_SERVER_SELECTION_TIMEOUT_MS=5000
MONGO_CONNECT_TIMEOUT_MS=5000
MONGO_SOCKET_TIMEOUT_MS=10000
```

### 4. Start the backend

Development:

```bash
npm run dev
```

Testing:

```bash
npm run dev:test
```

The backend will be available at:

```text
http://localhost:3001
```

Testing environment:

```text
http://localhost:3002
```

---

## Available Scripts

| Script | Description |
| --------- | ------------- |
| `npm run start` | Starts the backend using `.env`. |
| `npm run dev` | Starts the backend in watch mode using `.env`. |
| `npm run start:test` | Starts the backend using `.env.test`. |
| `npm run dev:test` | Starts the backend in watch mode using `.env.test`. |

---

## Environment Notes

- Environment variables are loaded from `.env` or `.env.test`.
- `DNS_SERVERS` provides a fallback when local DNS resolution fails with MongoDB Atlas.
- MongoDB timeout values are optional.
- The backend intentionally fails to start if the database connection cannot be established.

---

## Health Check

```text
GET /health
```

Expected response:

```json
{
  "status": "ok",
  "service": "world-forge-backend"
}
```

---

## Project Structure

```text
apps/backend/src
├─ application/
│  ├─ dtos/
│  ├─ errors/
│  ├─ ids/
│  ├─ mappers/
│  ├─ services/
│  └─ validators/
├─ controllers/
├─ infra/
│  ├─ db/
│  ├─ mappers/
│  ├─ repositories/
│  └─ schemas/
├─ middlewares/
├─ routes/
├─ app.ts
└─ server.ts
```

---

## Domain Integration

The backend consumes the shared `@world-forge/domain` package.

The domain layer:

- Defines entities.
- Provides shared types.
- Declares repository contracts.
- Contains business rules.

The backend never redefines domain models.

---

## Persistence

Persistence is implemented using MongoDB Atlas.

Current infrastructure includes:

- MongoDB schemas
- Repository implementations
- Data mappers
- Database bootstrap
- Connection management

Changing the persistence layer should not require modifications to controllers or application services.

---

## REST API

Current resources:

### Characters

- Create
- Get by ID
- List
- Update
- Archive

### Universes

- Create
- Get by ID
- List
- Update

---

## Engineering Practices

The backend follows modern software engineering practices, including:

- Layered architecture
- Dependency inversion
- Repository pattern
- Shared domain package
- Environment-based configuration
- Conventional Commits
- Pull Request workflow
- Testable application services

---

## Related Documentation

- Root README
- Domain README
- Frontend README
