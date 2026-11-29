# FitPilot Backend (Node + Express + MongoDB)

## Chalane ka tareeqa
```
npm install
npm run dev
```
API: http://localhost:5000  (health: /api/health)

1. `.env` mein `MONGO_URI` aur `JWT_SECRET` set karein (guide: docs/MONGODB.md).
2. Exercises aur foods ki list ek baar bharein: `npm run seed`
3. Tests (MongoDB chal raha ho): `npm test`

Frontend alag folder/ZIP mein hai. Development mein `CLIENT_URL=http://localhost:5173` kaafi hai.
Production: `NODE_ENV=production`, `CLIENT_URL=<frontend https url>`, alag domains hon to `COOKIE_SAMESITE=none`.
APIs: docs/api-contract.md. Aapka checklist: docs/MANUAL_STEPS.md.
