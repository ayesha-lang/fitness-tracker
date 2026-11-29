# Developer guide

Har member apna section likhe: models, routes, setup, testing.

## Member 1: Authentication and User Management
- Models: User, Feedback. Middleware: auth (JWT cookie), upload (multer, JPG/PNG/WEBP, 2 MB), validate (express-validator).
- Security: bcrypt (cost 12), httpOnly cookie, helmet, rate limit on /api/auth, mongo-sanitize, regex-escaped search.
- Setup: README.md. Dusre members ke liye: auth-guide.md.
- Tests: `cd server && npm test`.

## Member 2 / 3 / 4
TODO.
