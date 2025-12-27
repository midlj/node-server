// ...existing code...
const request = require('supertest');
const app = require('../src/app');
const mongoose = require('mongoose');

describe('Auth API', () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecom');
  });
  afterAll(async () => {
    await mongoose.disconnect();
  });

  it('should register a user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test', email: 'test@example.com', password: 'test123' });
    expect(res.statusCode).toBe(201);
  });

  it('should login a user', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test2', email: 'test2@example.com', password: 'test123' });
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test2@example.com', password: 'test123' });
    expect(res.statusCode).toBe(200);
    expect(res.body.accessToken).toBeDefined();
  });
});
// ...existing code...
