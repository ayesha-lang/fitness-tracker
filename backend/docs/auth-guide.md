# Auth guide (Members 2, 3, 4 ke liye)

## Route ko protect kaise karein
```js
const auth = require('../middleware/auth');
router.get('/', auth, async (req, res) => {
  const items = await Workout.find({ userId: req.userId }); // userId hamesha req.userId se, client se kabhi nahi
  res.json({ success: true, data: items });
});
```
- Login ke baad JWT `token` naam ki httpOnly cookie mein hota hai. Frontend mein Axios `withCredentials: true` (services/api.js mein pehle se hai).
- Ek record kholte/edit/delete karte waqt: `Model.findOne({ _id: req.params.id, userId: req.userId })`.
- Routes `server/app.js` mein pehle se mount hain aur Members 2-4 ka kaam ab bana hua hai (`/api/workouts`, `/api/nutrition` ...).
- Frontend: `const { user } = useAuth();` aur apne pages `api` (services/api.js) se call karein. Routes `App.jsx` mein pehle se hain.

## Response format
Success: `{ success: true, message, data }`. Error: `{ success: false, message, errors: [{ field, message }] }`.
Status codes: 400 invalid input, 401 not logged in, 403 forbidden, 404 not found, 500 server error.

## Theme aur mobile
- Colors hamesha `var(--primary)`, `var(--bg-card)` jaisi CSS variables se lein (`client/src/styles/theme.css`), taake dark/light dono chalen.
- Ready classes: `.card`, `.card-hero`, `.btn .btn-primary`, `.chip .chip-green`, `.summary-row`, `.icon-tile`, `.timeline`.
- Wide table/chart ko `<div className="table-scroll">` mein wrap karein taake phone par side scroll ho.
- Buttons 44px se chhote na rakhein, input ka font 16px.
- Units: user ki `user.preferences.units` (metric/imperial). Database mein hamesha metric (kg, cm) store karein.

## Account delete / data export
`server/routes/users.js` mein `// TODO` ki jagah apne collections ka cleanup/export add karein.
