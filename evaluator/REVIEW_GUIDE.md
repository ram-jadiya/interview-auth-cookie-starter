# Evaluator Review Guide

Do not share this file with candidates if you want a blind exercise.

## Can This Be Completed In 30-40 Minutes?

Yes, for a 4+ year full-stack developer, if the scope is kept to cookie auth only.
The app shell, demo user, routes, and UI are already provided. The candidate only
needs to wire the session flow correctly.

Avoid expanding the live task into database auth, OAuth, refresh tokens, roles,
or production deployment.

## Strong Solution Should Include

- Backend validates email/password against the demo user.
- Backend signs a short-lived token or creates an in-memory session.
- Backend sets `access_token` using `res.cookie(...)`.
- Cookie options include:
  - `httpOnly: true`
  - `sameSite: 'lax'`
  - `secure: process.env.NODE_ENV === 'production'`
  - reasonable `maxAge`
- Express CORS uses `credentials: true`.
- Frontend fetch calls use `credentials: 'include'`.
- `/auth/me` verifies the cookie and returns the public user.
- `/auth/logout` clears the same cookie name/options.
- No token storage in `localStorage` or `sessionStorage`.

## Good Interview Questions

1. Why can the frontend not set an `HttpOnly` cookie?
2. Why does `fetch` need `credentials: 'include'`?
3. What does `SameSite=Lax` protect against, and when would you use `None`?
4. Why should the cookie be `Secure` in production?
5. How would you add refresh tokens safely?
6. What would change if frontend and backend were on different domains?

## Scoring

Technical correctness: 50

- Cookie set by backend: 10
- Correct cookie flags: 10
- Correct CORS + credentials flow: 10
- Correct `/auth/me` verification: 10
- Correct logout/clear-cookie behavior: 5
- Clean error handling: 5

Security judgment: 25

- Avoids localStorage token storage: 8
- Understands HttpOnly and CSRF tradeoffs: 7
- Does not leak password/token to UI logs: 5
- Mentions production hardening: 5

Code quality: 15

- Small focused changes: 5
- Clear types and readable flow: 5
- No unrelated rewrites: 5

Communication: 10

- Explains implementation clearly: 5
- Names remaining risks and next steps: 5

## Red Flags

- Stores JWT in localStorage.
- Sets cookies from frontend JavaScript.
- Leaves CORS as wildcard with credentials.
- Sends password back to the frontend.
- Changes the assignment into OAuth or database work.
- Hardcodes production secrets.
