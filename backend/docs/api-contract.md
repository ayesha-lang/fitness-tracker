# API contract

Base URL: `/api`. Auth: JWT httpOnly cookie `token`. Success: `{ success: true, message?, data }`. Error: `{ success: false, message, errors?: [{ field, message }] }`.

## Member 1 (implemented)
| Method | Endpoint | Body / query | Response data |
|---|---|---|---|
| POST | /auth/register | multipart: name, username, email, password, consentAccepted='true', profileImage? | user |
| POST | /auth/login | { email, password } | user |
| POST | /auth/logout | - | - |
| GET | /users/profile | - | user |
| PUT | /users/profile | multipart/json: name?, username?, units?, theme?, notificationsEnabled?, profileImage? | user |
| PUT | /users/password | { currentPassword, newPassword } | - |
| GET | /users/search?q= | q (min 2 chars) | [{ name, username, profileImage }] |
| GET | /users/export | - | JSON file |
| DELETE | /users/account | { password } | - |
| GET/POST | /feedback | { type, subject, message } | feedback(s) |

## Member 2: workouts and exercises
| Method | Endpoint | Body / query |
|---|---|---|
| GET | /workouts | ?type=&from=YYYY-MM-DD&to=&limit= |
| POST | /workouts | { title, type, date, durationMin, caloriesBurned, notes, exercises:[{ name, exerciseId?, sets:[{ reps, weight(kg) }] }] } |
| GET/PUT/DELETE | /workouts/:id | same body for PUT |
| GET | /exercises | ?q=&muscleGroup=&category= |
| GET | /exercises/:id | - |

## Member 3: nutrition
| Method | Endpoint | Body / query |
|---|---|---|
| GET | /nutrition | ?date=YYYY-MM-DD -> { date, logs, totals, calorieTarget } |
| GET | /nutrition/history | ?days=7 -> daily totals |
| GET | /nutrition/foods | ?q= |
| POST | /nutrition | catalogue: { meal, date, foodId, quantity } or manual: { meal, date, name, calories, protein, carbs, fat } |
| PUT/DELETE | /nutrition/:id | - |

## Member 4: progress, goals, dashboard, analytics, reports, notifications
| Method | Endpoint | Notes |
|---|---|---|
| GET/POST | /progress | { date, weightKg, heightCm, bodyFatPct, chestCm, waistCm, hipsCm, notes } (kg/cm) |
| GET/PUT/DELETE | /progress/:id | - |
| GET/POST | /goals | { type: weight/workouts/calories/custom, title, targetValue, deadline } |
| PUT/DELETE | /goals/:id | PUT can set status active/completed/abandoned |
| GET | /dashboard | today summary, week workouts, goals, recent workouts |
| GET | /analytics?days=30 | weight, workoutsPerDay, caloriesPerDay, workoutsByType |
| GET | /reports/summary?from=&to= | totals for the period |
| GET | /reports/export?type=workouts/nutrition/progress&from=&to= | CSV download |
| GET | /notifications | { items, unread } |
| PUT | /notifications/read-all, /notifications/:id/read | - |
| DELETE | /notifications/:id | - |

Weight/height/measurements hamesha kg aur cm mein save hote hain; frontend user ki unit preference ke hisaab se convert karta hai.
