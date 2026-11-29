# Database design (MongoDB)

Database: `fitness`. Schemas `server/models/` mein hain.

| Collection | Owner | Main fields |
|---|---|---|
| users | M1 | name, username (unique), email (unique), passwordHash, profileImage, consentAccepted, preferences{units, theme, notificationsEnabled} |
| feedbacks | M1 | userId, type, subject, message |
| workouts | M2 | userId, title, type, date, durationMin, caloriesBurned, exercises[] |
| exercises | M2 | name, muscleGroup, category, equipment |
| foods | M3 | name, servingSize, calories, protein, carbs, fat |
| nutritionlogs | M3 | userId, date, meal, name, quantity, calories, macros |
| progressrecords | M4 | userId, date, weightKg, heightCm, bodyFatPct, measurements |
| fitnessgoals | M4 | userId, type, title, targetValue, currentValue, deadline, status |
| notifications | M4 | userId, title, body, read |

Rules: har user-data collection mein `userId` (indexed). Weight/height hamesha kg/cm mein store karein. Account delete par sab collections se `userId` ka data hatna chahiye.
Setup, Atlas aur backup: `docs/MONGODB.md`.
