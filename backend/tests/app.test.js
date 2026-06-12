process.env.JWT_SECRET = 'test-secret';
process.env.DB_STORAGE = 'data/test.sqlite';

const request = require('supertest');
const app = require('../src/app');

describe('backend app', () => {
  it('responds health', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});