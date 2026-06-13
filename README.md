# Auth Cookie Interview Starter

This is a small full-stack coding exercise for a 30-40 minute interview.

The goal is to implement a cookie-based login flow between:

- `apps/web` - React + Vite frontend
- `apps/api` - Node + Express backend

The backend must set the session cookie. Frontend JavaScript cannot create an
`HttpOnly` cookie.

## Candidate Task

Implement authentication with an `HttpOnly` cookie.

After your changes:

1. A user can log in from the React app.
2. The Express API sets an `access_token` cookie with `HttpOnly`.
3. The React app can call `/auth/me` after login and display the current user.
4. The dashboard is only visible when the session is valid.
5. Logout clears the cookie and returns the UI to the login screen.

Use this demo account:

```text
email: alex@example.test
password: password123
```

## Expected Security Properties

- Do not store the token in `localStorage` or `sessionStorage`.
- The cookie must be set by the API using `Set-Cookie`.
- The cookie must be `HttpOnly`.
- Browser requests that need cookies must use `credentials: 'include'`.
- Express CORS must allow credentials for the frontend origin.
- Invalid login should return `401`.
- Missing or invalid session should return `401` from `/auth/me`.

## Setup

```bash
pnpm install
cp apps/api/.env.example apps/api/.env
pnpm dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:4100
```

## Useful API Endpoints

```http
POST /auth/login
GET /auth/me
POST /auth/logout
GET /health
```

## Timebox

Suggested split:

- 5 minutes: run the app and inspect the TODOs
- 20 minutes: implement backend cookie auth and frontend credentialed requests
- 5 minutes: verify login, reload, `/auth/me`, and logout
- 5 minutes: explain the fix and tradeoffs

## Deliverables

Please provide:

- The code changes
- A short root-cause / implementation note
- Commands you ran
- Any security improvements you would add with more time

## Bonus

If time remains:

- Add a protected `/api/tasks` endpoint.
- Add a frontend loading state while checking `/auth/me`.
- Add basic tests for login success/failure.
