# Aapko haath se kya karna hai (Member 1 checklist)

Code taiyar hai, lekin ye cheezein sirf aap kar sakte hain.

## A. Pehli baar chalane se pehle (aaj)
- [ ] Node.js LTS, Git, VS Code, MongoDB (ya Atlas account), Postman install karein.
- [ ] ZIP extract karein, VS Code mein `fitness-tracker` folder kholein.
- [ ] `server/.env` kholein: `MONGO_URI` set karein (`docs/MONGODB.md`) aur `JWT_SECRET` ko lambi random string se badlein.
- [ ] `cd server && npm install && npm run dev` (jab "MongoDB connected" dikhe tab theek hai).
- [ ] `cd server && npm run seed` (exercises aur foods ki list bharta hai, ek baar).
- [ ] `cd client && npm install && npm run dev`, phir http://localhost:5173 kholein.
- [ ] Register, login, profile edit, theme change, feedback, logout: sab khud test karein.
- [ ] `cd server && npm test`: auth aur modules ke tests pass hone chahiye (MongoDB chal raha ho).
- [ ] Phone par check karein (README ka "Phone par chalana"). Layout mein koi masla ho to screenshot lekar mujhe bhejein.

## B. Team ke saath (Hafta 1-2)
- [ ] GitHub par repo banayein, ye project push karein (`git init`, `git add .`, `git commit`, branch `member1-auth`).
- [ ] Baaki 3 members ko repo ka access dein. `.env` kisi ko GitHub se nahi, private chat se dein.
- [ ] Faisla karein: shared Atlas database ya sab ka apna local.
- [ ] Members 2-4 ko `docs/auth-guide.md` dein: apne routes mein `auth` middleware aur `req.userId` use karein.
- [ ] Team meeting mein tay karein: followers/forum banane hain ya nahi, aur profile picture ka storage (abhi `server/uploads/` folder mein hai).
- [ ] Asli Figma/colors mil jayein to `client/src/styles/theme.css` ke upar ke variables badlein.

## C. Baaki kaam jo aapke hain
- [ ] Wireframes (Register, Login, Profile) agar spec/teacher ko chahiye.
- [ ] Do status reports (7vein/10vein din): progress, tasks, challenges + code/screenshots ZIP. Template spec ZIP ki .xls files mein hai.
- [ ] Members 2-4 ke PRs mein security review (userId client se na aaye, har query `userId: req.userId` se).
- [ ] `server/routes/users.js` ke `// TODO` mein dusre members ke data ka export/delete jodna (jab unke models ready hon).
- [ ] Cross-browser testing: Chrome, Firefox, Edge, Safari/phone.
- [ ] Accessibility check: keyboard se chalana, labels, contrast.
- [ ] User guide mein auth screens ke screenshots lagana (`docs/user-guide.md`).
- [ ] Developer doc ka apna hissa (`docs/developer-guide.md`).
- [ ] Video demo mein apna hissa: register (image ke saath), login, profile edit, theme, settings, feedback, search.

## D. Deploy aur final submission
- [ ] Hosting: server (Render/Railway/VPS), client (Netlify/Vercel), database (Atlas). HTTPS zaroor.
- [ ] Server env: `NODE_ENV=production`, `CLIENT_URL`, `MONGO_URI`, `JWT_SECRET`. Alag domains hon to `COOKIE_SAMESITE=none` aur client par `VITE_API_URL`.
- [ ] Production par `server/uploads/` kuch hosts par restart par mit jata hai. Persistent disk ya cloud storage (Cloudinary/S3) sochein.
- [ ] `mongodump` se database backup (`docs/MONGODB.md`).
- [ ] Test login credentials docs mein likhein.
- [ ] Final ZIP: source code, documentation, DB backup, status reports. ZIP ka naam: Batch-Group-Project Title. **Sirf ek submission allowed hai**, bhejne se pehle poori list check karein.

## E. Jo is project mein nahi hai
- Forgot/Reset password (spec mein nahi, email setup chahiye).
- Followers/forum, AI Chat Coach, Adaptive Plan (original plan mein optional; sirf unka look theme mein hai).
- Image storage cloud par (abhi local folder).
