process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_secret';
process.env.CLIENT_URL = 'http://localhost:5173';
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');

const base = { name: 'Test User', username: 'testuser', email: 'test@example.com', password: 'Pass1234', consentAccepted: 'true' };

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_TEST_URI || 'mongodb://127.0.0.1:27017/fitness_test');
  await User.deleteMany({});
});
afterAll(async () => { await User.deleteMany({}); await mongoose.disconnect(); });

test('register succeeds and hides passwordHash', async () => {
  const res = await request(app).post('/api/auth/register').field(base);
  expect(res.status).toBe(201);
  expect(res.body.data.passwordHash).toBeUndefined();
});
test('duplicate email rejected', async () => {
  const res = await request(app).post('/api/auth/register').field({ ...base, username: 'other' });
  expect(res.status).toBe(400);
});
test('weak password rejected', async () => {
  const res = await request(app).post('/api/auth/register').field({ ...base, email: 'x@example.com', username: 'xuser', password: 'abc' });
  expect(res.status).toBe(400);
});
test('missing consent rejected', async () => {
  const res = await request(app).post('/api/auth/register').field({ ...base, email: 'y@example.com', username: 'yuser', consentAccepted: 'false' });
  expect(res.status).toBe(400);
});
test('wrong password gives 401', async () => {
  const res = await request(app).post('/api/auth/login').send({ email: base.email, password: 'wrong123' });
  expect(res.status).toBe(401);
});
test('profile blocked without login', async () => {
  expect((await request(app).get('/api/users/profile')).status).toBe(401);
});
test('invalid token rejected', async () => {
  const res = await request(app).get('/api/users/profile').set('Cookie', ['token=garbage']);
  expect(res.status).toBe(401);
});
test('login, update profile, logout flow', async () => {
  const agent = request.agent(app);
  expect((await agent.post('/api/auth/login').send({ email: base.email, password: base.password })).status).toBe(200);
  const up = await agent.put('/api/users/profile').send({ name: 'New Name', theme: 'light' });
  expect(up.status).toBe(200);
  expect(up.body.data.preferences.theme).toBe('light');
  expect((await agent.post('/api/auth/logout')).status).toBe(200);
});
