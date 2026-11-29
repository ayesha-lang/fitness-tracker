// Members 2-4 ke APIs ke tests. MongoDB chal raha ho: npm test
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_secret';
process.env.CLIENT_URL = 'http://localhost:5173';
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');
const Workout = require('../models/Workout');
const NutritionLog = require('../models/NutritionLog');
const ProgressRecord = require('../models/ProgressRecord');
const FitnessGoal = require('../models/FitnessGoal');
const Notification = require('../models/Notification');
const Food = require('../models/Food');

const mk = (n) => ({ name: 'User ' + n, username: 'moduser' + n, email: `mod${n}@example.com`, password: 'Pass1234', consentAccepted: 'true' });
let a; // user 1
let b; // user 2
let food;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_TEST_URI || 'mongodb://127.0.0.1:27017/fitness_test');
  await User.deleteMany({ email: { $in: [mk(1).email, mk(2).email] } });
  a = request.agent(app);
  b = request.agent(app);
  expect((await a.post('/api/auth/register').field(mk(1))).status).toBe(201);
  expect((await b.post('/api/auth/register').field(mk(2))).status).toBe(201);
  await Food.deleteMany({ name: 'Test Roti' });
  food = await Food.create({ name: 'Test Roti', servingSize: '1 piece', calories: 100, protein: 3, carbs: 20, fat: 2 });
});

afterAll(async () => {
  const users = await User.find({ email: { $in: [mk(1).email, mk(2).email] } });
  const ids = users.map((u) => u._id);
  await Promise.all([Workout, NutritionLog, ProgressRecord, FitnessGoal, Notification].map((M) => M.deleteMany({ userId: { $in: ids } })));
  await User.deleteMany({ _id: { $in: ids } });
  await Food.deleteMany({ name: 'Test Roti' });
  await mongoose.disconnect();
});

test('module routes need login', async () => {
  for (const p of ['workouts', 'nutrition', 'progress', 'goals', 'dashboard', 'notifications'])
    expect((await request(app).get('/api/' + p)).status).toBe(401);
});

describe('workouts', () => {
  let id;
  test('create, list, get', async () => {
    const res = await a.post('/api/workouts').send({ title: 'Leg day', type: 'strength', durationMin: 45, exercises: [{ name: 'Squat', sets: [{ reps: 10, weight: 60 }] }] });
    expect(res.status).toBe(201);
    id = res.body.data._id;
    expect((await a.get('/api/workouts')).body.data.length).toBe(1);
    expect((await a.get('/api/workouts/' + id)).body.data.exercises[0].sets[0].weight).toBe(60);
  });
  test('title is required', async () => {
    expect((await a.post('/api/workouts').send({ title: '' })).status).toBe(400);
  });
  test('another user cannot read, edit or delete it', async () => {
    expect((await b.get('/api/workouts/' + id)).status).toBe(404);
    expect((await b.put('/api/workouts/' + id).send({ title: 'Hacked' })).status).toBe(404);
    expect((await b.delete('/api/workouts/' + id)).status).toBe(404);
    expect((await b.get('/api/workouts')).body.data.length).toBe(0);
  });
  test('bad id gives 404', async () => {
    expect((await a.get('/api/workouts/not-an-id')).status).toBe(404);
  });
  test('update works', async () => {
    const res = await a.put('/api/workouts/' + id).send({ title: 'Leg day 2' });
    expect(res.body.data.title).toBe('Leg day 2');
  });
});

describe('nutrition', () => {
  test('catalogue food multiplies by quantity', async () => {
    const res = await a.post('/api/nutrition').send({ meal: 'lunch', foodId: String(food._id), quantity: 2 });
    expect(res.status).toBe(201);
    expect(res.body.data.calories).toBe(200);
  });
  test('manual entry needs calories', async () => {
    expect((await a.post('/api/nutrition').send({ meal: 'snack', name: 'Nuts' })).status).toBe(400);
    expect((await a.post('/api/nutrition').send({ meal: 'snack', name: 'Nuts', calories: 50 })).status).toBe(201);
  });
  test('daily totals add up', async () => {
    const res = await a.get('/api/nutrition');
    expect(res.body.data.totals.calories).toBe(250);
  });
  test('history groups by day', async () => {
    const res = await a.get('/api/nutrition/history?days=7');
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].calories).toBe(250);
  });
  test('other user sees nothing', async () => {
    expect((await b.get('/api/nutrition')).body.data.totals.calories).toBe(0);
  });
});

describe('progress and goals', () => {
  test('weight out of range is rejected', async () => {
    expect((await a.post('/api/progress').send({ weightKg: 5 })).status).toBe(400);
  });
  test('empty measurement is rejected', async () => {
    expect((await a.post('/api/progress').send({})).status).toBe(400);
  });
  test('weight goal progress follows latest weight', async () => {
    expect((await a.post('/api/progress').send({ weightKg: 80 })).status).toBe(201);
    const g = await a.post('/api/goals').send({ type: 'weight', title: 'Lose 5kg', targetValue: 75 });
    expect(g.status).toBe(201);
    expect(g.body.data.progressPct).toBe(0);
    await a.post('/api/progress').send({ weightKg: 77.5, date: new Date().toISOString().slice(0, 10) });
    const list = await a.get('/api/goals');
    expect(list.body.data[0].progressPct).toBe(50);
  });
  test('goal needs a target', async () => {
    expect((await a.post('/api/goals').send({ type: 'custom', title: 'x' })).status).toBe(400);
  });
});

describe('dashboard, analytics, reports, notifications', () => {
  test('dashboard summary', async () => {
    const res = await a.get('/api/dashboard');
    expect(res.status).toBe(200);
    expect(res.body.data.weekWorkouts).toBe(1);
    expect(res.body.data.today.nutrition.totals.calories).toBe(250);
  });
  test('analytics returns filled days', async () => {
    const res = await a.get('/api/analytics?days=7');
    expect(res.body.data.workoutsPerDay.length).toBe(7);
  });
  test('csv export and bad type', async () => {
    const ok = await a.get('/api/reports/export?type=workouts');
    expect(ok.status).toBe(200);
    expect(ok.headers['content-type']).toMatch(/text\/csv/);
    expect((await a.get('/api/reports/export?type=bad')).status).toBe(400);
  });
  test('workout created a notification, which can be read', async () => {
    const res = await a.get('/api/notifications');
    expect(res.body.data.unread).toBeGreaterThan(0);
    expect((await a.put('/api/notifications/read-all')).status).toBe(200);
    expect((await a.get('/api/notifications')).body.data.unread).toBe(0);
  });
});

test('deleting the account removes all of its data', async () => {
  const res = await b.delete('/api/users/account').send({ password: 'Pass1234' });
  expect(res.status).toBe(200);
  const u = await User.findOne({ email: mk(2).email });
  expect(u).toBeNull();
});
