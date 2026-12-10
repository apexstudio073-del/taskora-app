# TASKORA

TASKORA is a TypeScript task manager with an Expo Router mobile app and a separate Express/Mongoose API.

## Requirements

- Node.js 20+
- MongoDB (local or hosted)

## Start the API

```powershell
Copy-Item apps\api\.env.example apps\api\.env
# Set MONGODB_URI and a long random JWT_SECRET in apps\api\.env
npm install
npm run api:dev
```

The API listens on `http://localhost:4000`. It will fail fast if required environment variables are missing or MongoDB cannot be reached.

For a production build, run:

```powershell
npm run api:build
npm start --workspace @taskora/api
```

## Start the mobile app

```powershell
Copy-Item apps\mobile\.env.example apps\mobile\.env
```

Set `EXPO_PUBLIC_API_URL` in `apps/mobile/.env` to the API URL reachable from your device (for an Android emulator, commonly `http://10.0.2.2:4000/api`; for iOS simulator, `http://localhost:4000/api`). Then run:

```powershell
npm run mobile
```

On a physical device, use your computer's LAN IP and ensure the device and computer share a network.

## Validate the workspaces

```powershell
npm run typecheck
npm run api:build
npm test --workspace @taskora/api
npm exec --workspace @taskora/mobile -- expo install --check
npm exec --workspace @taskora/mobile -- expo export --platform android
```

The API route tests exercise health, authentication guards, request validation, and malformed JSON handling without MongoDB. Signup/login success and persisted task CRUD require a reachable MongoDB instance.

## Workspace layout

- `apps/mobile` — Expo, Expo Router, Zustand, Axios, SecureStore.
- `apps/api` — Express MVC routes/controllers/services, JWT auth, MongoDB persistence.
- `packages/shared` — shared task/auth types and Zod contracts.

## Current scope

Authentication, task CRUD/completion, search and status/priority filtering, categories, due-date calendar grouping, progress summaries, profile and theme preferences are wired to the API where applicable. Profile preferences and theme selection are currently client-side; production persistence, password reset/email verification, push notifications, richer calendar controls, and automated test coverage remain follow-up work.
