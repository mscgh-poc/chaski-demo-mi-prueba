import { afterAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';

describe('items service', () => {
  const app = createApp();
  afterAll(async () => { await app.close(); });
    expect((await app.inject({ method: 'POST', url: '/items', payload })).statusCode).toBe(201);
    expect((await app.inject('/items')).json()).toEqual({ items: [payload] });
    expect((await app.inject({ method: 'POST', url: '/items', payload })).statusCode).toBe(409);
  });
  it.each([{}, { id: '../escape', name: 'Bad' }, { id: 'x', name: '' }])('rejects invalid input %j', async payload => {
    expect((await app.inject({ method: 'POST', url: '/items', payload })).statusCode).toBe(400);
  });
  it('returns 404 for unknown routes', async () => {
    const unknown = await app.inject('/unknown');
    expect(unknown.statusCode).toBe(404);
    expect(unknown.headers['x-content-type-options']).toBe('nosniff');
  });
});
