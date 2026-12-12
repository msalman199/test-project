const request = require('supertest');
const { app } = require('../app');

describe('API Endpoints', () => {
  test('GET / should return welcome message', async () => {
    const response = await request(app).get('/').expect(200);
    expect(response.body.message).toBe('Calculator API is running');
  });

  test('POST /add should add two numbers', async () => {
    const response = await request(app).post('/add').send({ a: 5, b: 3 }).expect(200);
    expect(response.body.result).toBe(8);
  });

  test('POST /divide should return error for division by zero', async () => {
    const response = await request(app).post('/divide').send({ a: 10, b: 0 }).expect(400);
    expect(response.body.error).toBe('Division by zero');
  });
});
