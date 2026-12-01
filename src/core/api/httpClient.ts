import { useAuthStore } from '@/core/store/authStore';
import type { ApiErrorPayload } from '@/core/types/api';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '/api/v1';
const DEFAULT_TIMEOUT_MS = 15_000;

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors?: Record<string, string> | null;

  constructor(
    status: number,
    code: string,
    message: string,
    fieldErrors?: Record<string, string> | null
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  query?: Record<string, string | number | boolean | undefined | null>;
  signal?: AbortSignal;
  timeoutMs?: number;
}

function randomHex(byteCount: number): string {
  const bytes = new Uint8Array(byteCount);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < byteCount; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function buildTraceparent(): string {
  return `00-${randomHex(16)}-${randomHex(8)}-01`;
}

function buildUrl(path: string, query?: RequestOptions['query']): string {
  const normalizedBase = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const full = `${normalizedBase}${normalizedPath}`;

  if (!query) {
    return full;
  }

  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value));
    }
  });

  const qs = params.toString();
  return qs ? `${full}?${qs}` : full;
}

function composeAbortController(
  externalSignal?: AbortSignal,
  timeoutMs = DEFAULT_TIMEOUT_MS
): { controller: AbortController; cleanup: () => void; didTimeout: () => boolean } {
  const controller = new AbortController();
  let timedOut = false;

  const timer = globalThis.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  return {
    controller,
    didTimeout: () => timedOut,
    cleanup: () => {
      globalThis.clearTimeout(timer);
      externalSignal?.removeEventListener('abort', onExternalAbort);
    },
  };
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = useAuthStore.getState().token;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    traceparent: buildTraceparent(),
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const { controller, cleanup, didTimeout } = composeAbortController(
    options.signal,
    options.timeoutMs ?? DEFAULT_TIMEOUT_MS
  );

  let response: Response;
  try {
    response = await fetch(buildUrl(path, options.query), {
      method: options.method ?? 'GET',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });
  } catch (error) {
    cleanup();
    if (didTimeout()) {
      throw new ApiClientError(
        408,
        'REQUEST_TIMEOUT',
        'Skybook API took too long to respond. Please retry in a moment.'
      );
    }
    if (options.signal?.aborted) {
      throw error;
    }
    throw new ApiClientError(
      0,
      'NETWORK_ERROR',
      'Unable to reach the Skybook booking service. Offline demonstration preview remains available.'
    );
  }
  cleanup();

  if (response.status === 204) {
    return undefined as T;
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const payload: unknown = isJson ? await response.json() : null;

  if (!response.ok) {
    const isAuthEndpoint = path.startsWith('/auth/');
    if (response.status === 401 && !isAuthEndpoint && token) {
      useAuthStore.getState().clearSession();
    }
    const err = payload as Partial<ApiErrorPayload> | null;
    throw new ApiClientError(
      response.status,
      err?.code ?? 'HTTP_ERROR',
      err?.message ?? `Request failed with status ${response.status}`,
      err?.fieldErrors ?? null
    );
  }

  return payload as T;
}
