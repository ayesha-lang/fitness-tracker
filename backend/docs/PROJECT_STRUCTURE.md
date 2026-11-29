# Project structure aur ownership

```
fitness-tracker/
├── README.md, .gitignore
├── docs/                MANUAL_STEPS, MONGODB, auth-guide, api-contract, database-design, user-guide, developer-guide, status-reports/
├── server/              Node + Express + MongoDB
│   ├── server.js, app.js, .env
│   ├── config/db.js                         (M1)
│   ├── middleware/      auth, upload, validate          (M1)
│   ├── models/          User, Feedback (M1) | Workout, Exercise (M2) | Food, NutritionLog (M3) | ProgressRecord, FitnessGoal, Notification (M4)
│   ├── controllers/     authController (M1) | workout, exercise (M2) | nutrition (M3) | progress, goal, dashboard, analytics, report (M4)
│   ├── routes/          auth, users, feedback (M1) | workouts, exercises (M2) | nutrition (M3) | progress, goals, dashboard, analytics, reports, notifications (M4)
│   ├── services/        nutritionService (M3), reportService (M4)
│   ├── seeds/           exercises.seed (M2), foods.seed (M3)
│   ├── utils/           token (M1), placeholderRouter
│   ├── uploads/         profile images (git mein nahi)
│   └── tests/           auth (M1), workouts (M2), nutrition (M3), dashboard (M4)
└── client/              React + Vite
    └── src/
        ├── main.jsx, App.jsx (routes sab pehle se hain)
        ├── styles/theme.css                 (M1: shared theme + mobile)
        ├── services/    api (M1), workoutService (M2), nutritionService (M3), progressService (M4)
        ├── context/AuthContext.jsx          (M1)
        ├── components/  Navbar (desktop menu + mobile tab bar), ProtectedRoute, Avatar, Field, ComingSoon | workouts/ (M2) nutrition/ (M3) charts/ (M4)
        └── pages/       Dashboard | auth/ (M1) | workouts/ (M2) | nutrition/ (M3) | progress/ (M4) | dashboard/ (M4)
```

## Shared files (conflict se bachne ke liye)
- `server/app.js`: sab routes pehle se mount hain, dobara kuch add na karein.
- `client/src/App.jsx`: sab routes pehle se hain. Naya page ho to sirf ek line add karein.
- `client/src/components/Navbar.jsx`: `TABS` list (mobile) aur desktop `nav` mein link.
- `server/routes/users.js`: sirf `// TODO` mein apne collection ka export/delete.

## Branches
`member1-auth`, `member2-workout`, `member3-nutrition`, `member4-dashboard`. Har member apne folders mein kaam kare, PR se pehle kisi aur se review karwaye.
