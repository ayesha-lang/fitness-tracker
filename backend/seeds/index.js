// Ek command se sab seed: npm run seed
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await require('./exercises.seed')();
  await require('./foods.seed')();
  await mongoose.disconnect();
  console.log('Seeding complete');
})().catch((e) => { console.error(e.message); process.exit(1); });
