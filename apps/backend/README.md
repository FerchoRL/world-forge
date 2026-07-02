# Backend

The backend is the REST API of **World Forge**.

It exposes the application services through Express while keeping business rules centralized in the shared `domain` package.

The backend follows a layered architecture where the domain defines the business model and infrastructure provides concrete implementations such as MongoDB persistence.

---

## Responsibilities

The backend is responsible for:

- Exposing REST endpoints.
- Orchestrating application services.
- Persisting domain entities.
- Managing infrastructure concerns.
- Consuming the shared `domain` package.

Business rules remain outside the infrastructure layer and are shared across the entire application.

---

## Technology Stack

- Node.js
- Express
- TypeScript
- tsx
- dotenv
- cors
- mongoose
- MongoDB Atlas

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

## Running the Backend

Install dependencies:

```bash
cd apps/backend
npm install
```

Start the application:

```bash
npm run start
```

Development mode:

```bash
npm run dev
```

Testing environment:

```bash
npm run dev:test
```

Default server:

```text
http://localhost:3001
```

---

## Environment Configuration

Development:

```env
PORT=3001
DNS_SERVERS=8.8.8.8,1.1.1.1
MONGO_URI=<your_connection_string>
```

Testing:

```env
PORT=3002
DNS_SERVERS=8.8.8.8,1.1.1.1
MONGO_URI=<your_connection_string>
```

### Notes

- Environment variables are loaded from `.env` or `.env.test`.
- `DNS_SERVERS` provides a fallback when local DNS resolution fails with MongoDB Atlas.
- MongoDB timeout values are optional.
- The backend intentionally fails to start if the database connection cannot be established.

---

## Health Check

```text
GET /health
```

Response:

```json
{
  "status": "ok",
  "service": "world-forge-backend"
}
```

---

## Domain Integration

The backend consumes the shared `@world-forge/domain` package.

The domain layer:

- Defines entities.
- Declares repository contracts.
- Provides shared types.
- Contains business rules.

The backend never redefines domain models.

---

## Persistence

Persistence is implemented using MongoDB Atlas.

Infrastructure currently includes:

- Mongo schemas
- Repository implementations
- Data mappers
- Database bootstrap
- Connection management

Switching the persistence layer does not require changes to controllers or application services.

---

## REST API

Currently implemented resources:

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

## Design Principles

The backend follows a few core principles:

- Layered architecture.
- Shared domain model.
- Dependency inversion through contracts.
- Infrastructure isolated from business rules.
- Environment-based configuration.
- Testability as a first-class concern.

---

## Related Documentation

- Root README
- Domain README
- Frontend README
