import { describe, expect, it, vi } from 'vitest';
import FetchClient from './base';

describe('FetchClient', () => {
  const baseUrl = 'https://api.example.com';
  const client = new FetchClient({ baseUrl });

  it('should make a GET request', async () => {
    const fetchMock = vi.fn(
      () =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ data: 'GetRequestResult' }),
          headers: {
            get: () => 'application/json',
          },
        }) as unknown as Promise<Response>,
    );
    global.fetch = fetchMock;
    const response = await client.get('/read');
    expect(fetchMock).toHaveBeenCalledWith(`${baseUrl}/read`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: expect.any(AbortSignal),
    });
    expect(response).toEqual({ data: 'GetRequestResult' });
  });

  it('should make a POST request', async () => {
    const fetchMock = vi.fn(
      () =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ data: 'PostRequestResult' }),
          headers: {
            get: () => 'application/json',
          },
        }) as unknown as Promise<Response>,
    );
    global.fetch = fetchMock;
    const response = await client.post('/write', { dto: 'mockDto' });
    expect(fetchMock).toHaveBeenCalledWith(`${baseUrl}/write`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ dto: 'mockDto' }),
      signal: expect.any(AbortSignal),
    });
    expect(response).toEqual({ data: 'PostRequestResult' });
  });

  it('should make a PUT request', async () => {
    const fetchMock = vi.fn(
      () =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ data: 'PutRequestResult' }),
          headers: {
            get: () => 'application/json',
          },
        }) as unknown as Promise<Response>,
    );
    global.fetch = fetchMock;
    const response = await client.put('/update', { dto: 'mockDto' });
    expect(fetchMock).toHaveBeenCalledWith(`${baseUrl}/update`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ dto: 'mockDto' }),
      signal: expect.any(AbortSignal),
    });
    expect(response).toEqual({ data: 'PutRequestResult' });
  });

  it('should make a DELETE request', async () => {
    const fetchMock = vi.fn(
      () =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ data: 'DeleteRequestResult' }),
          headers: {
            get: () => 'application/json',
          },
        }) as unknown as Promise<Response>,
    );
    global.fetch = fetchMock;
    const response = await client.delete('/remove');
    expect(fetchMock).toHaveBeenCalledWith(`${baseUrl}/remove`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: expect.any(AbortSignal),
    });
    expect(response).toEqual({ data: 'DeleteRequestResult' });
  });

  it('should throw an error on non-200 response', async () => {
    const fetchMock = vi.fn(
      () =>
        Promise.resolve({
          ok: false,
          json: () => Promise.resolve({ message: 'Not Found' }),
          headers: {
            get: () => 'application/json',
          },
        }) as unknown as Promise<Response>,
    );
    global.fetch = fetchMock;

    await expect(client.get('/nothing')).rejects.toThrow('Not Found');
  });

  it('should handle network errors gracefully', async () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Network Error')));
    global.fetch = fetchMock;

    await expect(client.get('/read')).rejects.toThrow('Network Error');
  });
});
