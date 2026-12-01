import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiRequest, ApiClientError } from './httpClient';
import { useAuthStore } from '@/core/store/authStore';

function mockJsonResponse(status: number, body: unknown): Response {
  return new Response(status === 204 ? null : JSON.stringify(body), {
    status,
    headers: status === 204 ? {} : { 'content-type': 'application/json' },
  });
}

describe('httpClient white-box resilience & tracing', () => {
  beforeEach(() => {
    useAuthStore.getState().clearSession();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('attaches valid W3C traceparent, Bearer token, and drops null/empty query params', async () => {
    useAuthStore.setState({
      token: 'jwt-abc-123',
      user: {
        id: 'u1',
        email: 'pilot@skybook.io',
        fullName: 'Pilot',
        phone: null,
        role: 'CUSTOMER',
        createdAt: '2026-11-22T00:00:00Z',
      },
    });

    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(mockJsonResponse(200, { ok: true }));
    vi.stubGlobal('fetch', fetchMock);

    const data = await apiRequest<{ ok: boolean }>('/flights', {
      query: { origin: 'DXB', destination: null, airline: undefined, stops: '', passengers: 2 },
    });

    expect(data).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toBe('/api/v1/flights?origin=DXB&passengers=2');
    const headers = init?.headers as Record<string, string>;
    expect(headers.traceparent).toMatch(/^00-[0-9a-f]{32}-[0-9a-f]{16}-01$/);
    expect(headers.Authorization).toBe('Bearer jwt-abc-123');
  });

  it('returns undefined on HTTP 204 and maps 400 validation fieldErrors', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
      .mockResolvedValueOnce(
        mockJsonResponse(400, {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          fieldErrors: { email: 'Invalid email' },
        })
      );
    vi.stubGlobal('fetch', fetchMock);

    const empty = await apiRequest<void>('/flights/1/seats/hold', { method: 'DELETE' });
    expect(empty).toBeUndefined();

    await expect(apiRequest('/auth/register', { method: 'POST', body: {} })).rejects.toMatchObject({
      name: 'ApiClientError',
      status: 400,
      code: 'VALIDATION_ERROR',
      fieldErrors: { email: 'Invalid email' },
    });
  });

  it('clears auth session on 401 except for /auth/* endpoints', async () => {
    const spyClear = vi.spyOn(useAuthStore.getState(), 'clearSession');
    useAuthStore.setState({ token: 'stale-token' });

    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(mockJsonResponse(401, { code: 'UNAUTHORIZED', message: 'Bad login' }))
      .mockResolvedValueOnce(mockJsonResponse(401, { code: 'EXPIRED', message: 'Token expired' }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(apiRequest('/auth/login', { method: 'POST', body: {} })).rejects.toBeInstanceOf(
      ApiClientError
    );
    expect(spyClear).not.toHaveBeenCalled();

    await expect(apiRequest('/users/me')).rejects.toBeInstanceOf(ApiClientError);
    expect(spyClear).toHaveBeenCalledTimes(1);
  });

  it('distinguishes 408 REQUEST_TIMEOUT, external AbortSignal, and 0 NETWORK_ERROR', async () => {
    vi.useFakeTimers();
    const abortingFetch = vi.fn<typeof fetch>((_input, init) => {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          reject(new DOMException('Aborted', 'AbortError'));
        });
      });
    });
    vi.stubGlobal('fetch', abortingFetch);

    const pendingTimeout = apiRequest('/flights', { timeoutMs: 50 }).catch((e: unknown) => e);
    await vi.advanceTimersByTimeAsync(60);
    const timeoutErr = await pendingTimeout;
    expect(timeoutErr).toBeInstanceOf(ApiClientError);
    expect((timeoutErr as ApiClientError).status).toBe(408);
    expect((timeoutErr as ApiClientError).code).toBe('REQUEST_TIMEOUT');

    vi.useRealTimers();
    const externalController = new AbortController();
    externalController.abort();
    vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockRejectedValue(new DOMException('Aborted', 'AbortError')));
    await expect(apiRequest('/flights', { signal: externalController.signal })).rejects.toMatchObject({
      name: 'AbortError',
    });

    vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(apiRequest('/flights')).rejects.toMatchObject({
      status: 0,
      code: 'NETWORK_ERROR',
    });
  });
});
