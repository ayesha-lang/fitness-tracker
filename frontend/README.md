# FitPilot Frontend (React + Vite)

Saari .jsx files `src/` ke andar hain: `src/pages/`, `src/components/`, `src/context/`.
Pictures: `src/assets/img/` (guide: backend/docs/PICTURES.md). Theme: `src/styles/theme.css`.

## Chalane ka tareeqa
```
npm install
npm run dev
```
App: http://localhost:5173  (pehle backend chalayein, port 5000)

Development mein kuch set karne ki zaroorat nahi: app khud usi host ke port 5000 par API dhoondti hai (phone par bhi).
Backend kisi aur jagah ho to `.env` mein `VITE_API_URL=https://your-backend-url`.
Phone par: `http://<PC-IP>:5173`, ports 5173 aur 5000 firewall mein allow karein.
Build: `npm run build` (output `dist/`).
