# Pictures (images) kahan kahan lagi hain aur kese badlein

Sab pictures `client/src/assets/img/` mein hain. Ye purple theme ke mutabiq original illustrations (SVG) hain, to mobile par bhi saaf dikhti hain aur koi copyright ka masla nahi.

## Kaunsi picture kahan dikhti hai
| File | Kahan dikhti hai |
|---|---|
| `hero.svg` | Dashboard ka bara banner |
| `workouts.svg` | Workouts page ka banner |
| `nutrition.svg` | Nutrition page ka banner |
| `progress.svg` | Progress aur Reports pages ka banner |
| `goals.svg` | Goals page ka banner |
| `auth.svg` | Login aur Register card ke upar |
| `empty.svg` | Jahan data khali ho ("No workouts yet" wagairah) |

## Apni picture lagane ka asaan tareeqa
- **SVG ho to:** apni file ka naam upar wali file jaisa rakhein (jaise `hero.svg`) aur `client/src/assets/img/` mein purani ko replace kar dein. Code nahi badalna.
- **JPG/PNG ho to:** neeche wala ek line ka tareeqa dekhein.
- Save karke browser mein `Ctrl + F5`.

## JPG/PNG lagane ke liye (ek line badalni hoti hai)
Maslan Dashboard par `hero.jpg` lagani hai:
1. `hero.jpg` ko `client/src/assets/img/` mein rakhein.
2. `client/src/pages/dashboard/MainDashboard.jsx` mein ye line dhoondein:
   `import hero from '../../assets/img/hero.svg';`
3. Isay badlein: `import hero from '../../assets/img/hero.jpg';`

Isi tarah baaqi pages ki import line (har page ke shuru mein `import banner from '../../assets/img/....svg'`).

## Tips
- Image 500 KB se chhoti rakhein (mobile par tez khulti hai).
- Banner ki image lambi (wide) rakhein, jaise 800 x 250 pixels. Wo `object-fit: cover` se kat jati hai.
- Naam mein space na rakhein aur capital/small letters bilkul same likhein.
- Free photos: unsplash.com, pexels.com (licence dekh kar use karein). Logo ke liye Canva.
- Profile picture alag cheez hai: wo user khud Register/Profile page se lagata hai, `server/uploads/` mein save hoti hai.
