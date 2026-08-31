const request = require('supertest');
const app = require('./app');

describe('GET /to-binary/:decimal', () => {
  it('deve converter 10 para binario 1010 com status 200', async () => {
    const res = await request(app).get('/to-binary/10');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ decimal: 10, binary: '1010' });
  });

  it('deve retornar status 400 para entrada invalida', async () => {
    const res = await request(app).get('/to-binary/abc');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error');
  });
});