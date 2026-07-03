# Frontend

The frontend is the presentation layer of **World Forge**.

It provides a modern React application for managing characters, universes, and other domain entities while keeping business rules centralized in the shared `domain` package.

The application communicates with the backend through a REST API and was designed with maintainability, scalability, and automated testing as primary goals.

This frontend is part of the World Forge monorepo.

It cannot run as a standalone application because it depends on the backend REST API.

For a complete local setup, clone the entire repository instead of only this package.

---

## Responsibilities

This frontend is responsible for:

- Consuming the backend REST API.
- Rendering the main user interface.
- Managing client-side state with Zustand.
- Providing reusable UI components.
- Supporting end-to-end automation with Playwright.

Business rules remain outside this application and are shared through the `domain` package.

---

## Technology Stack

- Node.js
- React 19
- TypeScript
- Vite
- React Router DOM
- Zustand
- Tailwind CSS 4
- Radix UI
- Lucide React
- ESLint
- Playwright

---

## Prerequisites

Before running the frontend locally, make sure you have the following installed:

- Node.js 22 or later
- npm 10 or later
- Git
- The World Forge Backend project
- MongoDB (local or MongoDB Atlas, depending on your backend configuration)

The frontend depends on the backend API, so the backend must be configured and running before starting the application.

---

## Project Structure

```text
apps/frontend
├─ e2e/
│  ├─ data/         # Test data used by E2E suites
│  ├─ fixtures/     # Shared Playwright fixtures
│  ├─ pages/        # Page Objects
│  ├─ tests/        # Playwright test suites
│  └─ utils/        # Testing utilities
├─ public/          # Static assets served by Vite
├─ src/
│  ├─ app/          # Router, layouts, services and application wiring
│  │  └─ api/       # Shared HTTP client
│  ├─ components/   # Reusable UI components
│  ├─ features/     # Feature-specific state and logic
│  ├─ shared/       # Shared configuration and lightweight infrastructure
│  ├─ styles/       # Global styles, fonts and theme
│  ├─ main.tsx
│  └─ index.css
├─ .env
├─ .env.development
├─ .env.test
├─ playwright.config.ts
├─ vite.config.ts
└─ package.json
```

---

## Environment Configuration

The frontend uses **Vite Modes** to switch between backend environments.

| Mode        | Environment File     |
|-------------|----------------------|
| Development | `.env.development`   |
| Test        | `.env.test`          |

Required environment variables:

```env
# .env.development
VITE_API_BASE_URL=http://localhost:3001
```

```env
# .env.test
VITE_API_BASE_URL=http://localhost:3002
```

### Notes

- Environment files are not committed and must be created locally.
- `npm run dev` connects to the development backend.
- `npm run dev:test` connects to the testing backend.
- Configuration is loaded through `src/shared/config/env.ts`.
- The application intentionally fails during startup if `VITE_API_BASE_URL` is missing.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/FerchoRL/world-forge.git

cd world-forge
```

### 2. Install backend dependencies

```bash
cd apps/backend

npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend

npm install
```

### 4. Create the environment files

Frontend:

```text
apps/frontend/.env.development
apps/frontend/.env.test
```

Backend:

```text
apps/backend/.env
apps/backend/.env.test
```

Example frontend configuration:

```env
VITE_API_BASE_URL=http://localhost:3001
```

Example testing configuration:

```env
VITE_API_BASE_URL=http://localhost:3002
```

### 5. Install Playwright browsers

```bash
npx playwright install
```

or

```bash
npm run e2e:install
```

### 6. Start the backend

Development:

```bash
cd apps/backend

npm run dev
```

Testing:

```bash
npm run dev:test
```

### 7. Start the frontend

Development:

```bash
cd apps/frontend

npm run dev
```

Testing:

```bash
npm run dev:test
```

The application will be available at:

```text
http://localhost:5173
```

---

## End-to-End Testing

UI automation is implemented using **Playwright**.

Current configuration:

- `playwright.config.ts` uses `http://localhost:5173` as the base URL.
- Playwright does not automatically start the frontend or backend.
- Both services must be running before executing the suite.
- The current versioned suite lives under `e2e/tests/smoke`.

Recommended workflow:

### 1. Start the testing backend

```bash
cd apps/backend
npm run dev:test
```

### 2. Start the frontend in test mode

```bash
cd apps/frontend
npm run dev:test
```

### 3. Execute Playwright

```bash
npm run e2e
```

Interactive mode:

```bash
npm run e2e:ui
```

### Common Issues

If you receive:

```text
browserType.launch: Executable doesn't exist
```

Run:

```bash
npm run e2e:install
```

If you receive:

```text
ERR_CONNECTION_REFUSED
```

Verify that both frontend and backend are running.

If the frontend was started with `npm run dev` instead of `npm run dev:test`, it will connect to the development backend (`localhost:3001`).

---

## Available Scripts

| Script | Description |
| --------- | ------------- |
| `npm run dev` | Start Vite in development mode. |
| `npm run dev:test` | Start Vite using the test environment. |
| `npm run build` | Build the production bundle. |
| `npm run build:test` | Build using test environment variables. |
| `npm run preview` | Preview the production build. |
| `npm run preview:test` | Preview the testing build. |
| `npm run lint` | Run ESLint. |
| `npm run e2e:install` | Install Playwright browser binaries. |
| `npm run e2e` | Execute all Playwright tests. |
| `npm run e2e:ui` | Open Playwright UI Mode. |
| `npm run e2e:headed` | Execute tests with a visible browser. |
| `npm run e2e:debug` | Execute tests in debug mode. |
| `npm run e2e:smoke` | Execute the smoke suite only. |

---

## Project Conventions

- Main routing is located in `src/app/router.tsx`.
- Environment configuration lives in `src/shared/config/env.ts`.
- The shared HTTP client is located in `src/app/api/httpClient.ts`.
- API services are implemented under `src/app/services/`.
- Feature state is organized inside `src/features/`.
- End-to-end tests live under `e2e/tests/`.

---

## Local Setup Checklist

When cloning the project for the first time:

1. Install backend dependencies.
2. Install frontend dependencies.
3. Install Playwright browsers.
4. Start the backend.
5. Start the frontend.
6. Open `http://localhost:5173`.
7. Execute the Playwright test suite.
