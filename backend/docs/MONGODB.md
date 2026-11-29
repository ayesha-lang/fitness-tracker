# MongoDB: database ka kya hoga?

## Kya aapko database khud banana padega?
Nahi. MongoDB mein database aur collections **apne aap ban jate hain** jab pehli baar data save hota hai.
Aapko sirf MongoDB chalana hai aur `server/.env` mein `MONGO_URI` dena hai. Database ka naam URI ke aakhir mein hota hai (`.../fitness`).

## Collections jo bante hain
| Collection | Kaun banata hai | Kab banti hai |
|---|---|---|
| users | Member 1 | Pehla register karne par |
| feedbacks | Member 1 | Pehla feedback bhejne par |
| workouts, exercises | Member 2 | Unka code chalne par / seed se |
| foods, nutritionlogs | Member 3 | Unka code chalne par / seed se |
| progressrecords, fitnessgoals, notifications | Member 4 | Unka code chalne par |

`users` mein unique indexes (email, username) mongoose khud banata hai jab server start hota hai.

## Option A: Local MongoDB (Compass)
1. MongoDB Community Server install karein (service chalti rehti hai) aur MongoDB Compass.
2. `.env` mein: `MONGO_URI=mongodb://127.0.0.1:27017/fitness`
3. Server chalayein, ek user register karein, phir Compass mein `localhost:27017` connect karke `fitness` database dekhein.

## Option B: MongoDB Atlas (free, cloud)
1. mongodb.com/atlas par account banayein, free M0 cluster banayein.
2. Database Access: ek user banayein (username + password).
3. Network Access: apna IP add karein (testing ke liye `0.0.0.0/0`, deploy ke baad sirf zaroori IP).
4. Connect, Drivers: connection string copy karein.
5. `.env` mein: `MONGO_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/fitness`
   (password mein special characters hon to URL-encode karein.)

## Team ka database
Har member ka local database alag hota hai. Poori team ek hi data dekhe to **ek shared Atlas cluster** use karein aur sab apne `.env` mein wahi `MONGO_URI` rakhen. `.env` GitHub par kabhi push na karein; URI WhatsApp/private chat se share karein.

## Seed data (exercises aur foods)
```
cd server
node seeds/exercises.seed.js   (Member 2)
node seeds/foods.seed.js       (Member 3)
```

## Submission ke liye database backup
Spec mein database backup maanga gaya hai. MongoDB Database Tools install karke:
```
mongodump --uri="mongodb://127.0.0.1:27017/fitness" --out=db-backup
```
(Atlas ho to apna Atlas URI do.) `db-backup` folder final ZIP mein daalein. Restore: `mongorestore --uri="..." db-backup`.
Test login credentials ek test user bana kar docs mein likhein.

## Tests ka database
Tests alag `fitness_test` database use karte hain (`MONGO_TEST_URI`), aur har test ke baad usay saaf kar dete hain. Asli `fitness` database ko nahi chhoote.
