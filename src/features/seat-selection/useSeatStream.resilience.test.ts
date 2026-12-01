import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createElement, type ReactNode } from 'react';
import { useSeatStream } from './useSeatStream';

class FakeEventSource {
  static instances: FakeEventSource[] = [];
  readonly url: string;
  onerror: ((event: Event) => void) | null = null;
  closed = false;
  private listeners = new Map<string, Array<(event: Event) => void>>();

  constructor(url: string) {
    this.url = url;
    FakeEventSource.instances.push(this);
  }

  addEventListener(type: string, listener: (event: Event) => void): void {
    const existing = this.listeners.get(type) ?? [];
    existing.push(listener);
    this.listeners.set(type, existing);
  }

  emit(type: string): void {
    const handlers = this.listeners.get(type) ?? [];
    const ev = new Event(type);
    handlers.forEach((fn) => fn(ev));
  }

  close(): void {
    this.closed = true;
  }
}

describe('useSeatStream SSE resilience & cache invalidation', () => {
  afterEach(() => {
    FakeEventSource.instances = [];
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('connects to SSE endpoint, invalidates React Query on seat-update, handles errors, and closes on unmount', () => {
    vi.stubGlobal('EventSource', FakeEventSource);
    const queryClient = new QueryClient();
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries').mockResolvedValue();

    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(QueryClientProvider, { client: queryClient }, children);

    const { result, unmount } = renderHook(() => useSeatStream('flight-777', true), { wrapper });

    expect(FakeEventSource.instances).toHaveLength(1);
    const stream = FakeEventSource.instances[0];
    expect(stream.url).toBe('/api/v1/flights/flight-777/seats/stream');
    expect(result.current).toBe(false);

    act(() => {
      stream.emit('connected');
    });
    expect(result.current).toBe(true);

    act(() => {
      stream.emit('seat-update');
    });
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['seats', 'flight-777'] });

    act(() => {
      stream.onerror?.(new Event('error'));
    });
    expect(result.current).toBe(false);

    unmount();
    expect(stream.closed).toBe(true);
  });

  it('degrades cleanly when disabled or when EventSource is unavailable', () => {
    vi.stubGlobal('EventSource', undefined);
    const queryClient = new QueryClient();
    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(QueryClientProvider, { client: queryClient }, children);

    const { result } = renderHook(() => useSeatStream('flight-380', true), { wrapper });
    expect(result.current).toBe(false);
    expect(FakeEventSource.instances).toHaveLength(0);
  });
});
