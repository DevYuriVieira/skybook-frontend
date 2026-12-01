import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '/api/v1';

export function useSeatStream(flightId: string, enabled: boolean): boolean {
  const queryClient = useQueryClient();
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!enabled || !flightId || typeof window === 'undefined' || typeof EventSource === 'undefined') {
      setConnected(false);
      return undefined;
    }

    const normalizedBase = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
    const source = new EventSource(`${normalizedBase}/flights/${flightId}/seats/stream`);

    source.addEventListener('connected', () => {
      setConnected(true);
    });

    source.addEventListener('seat-update', () => {
      queryClient.invalidateQueries({ queryKey: ['seats', flightId] });
    });

    source.onerror = () => {
      setConnected(false);
    };

    return () => {
      setConnected(false);
      source.close();
    };
  }, [flightId, enabled, queryClient]);

  return connected;
}
