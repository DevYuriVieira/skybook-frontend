import { apiRequest } from './httpClient';
import type { Airport, CabinClass, Flight, FlightSearchParams, PagedResponse } from '@/core/types/api';

export const flightsApi = {
  listAirports: (q?: string, signal?: AbortSignal) =>
    apiRequest<Airport[]>('/airports', { query: { q }, signal }),

  searchFlights: (params: FlightSearchParams, signal?: AbortSignal) =>
    apiRequest<PagedResponse<Flight>>('/flights', {
      signal,
      query: {
        origin: params.origin,
        destination: params.destination,
        departureDate: params.departureDate,
        cabinClass: params.cabinClass,
        passengers: params.passengers,
        maxPrice: params.maxPrice,
        maxDurationMinutes: params.maxDurationMinutes,
        airlineCode: params.airlineCode,
        maxStops: params.maxStops,
        sortBy: params.sortBy,
        page: params.page ?? 0,
        size: params.size ?? 10,
      },
    }),

  getFlight: (flightId: string, cabinClass: CabinClass, signal?: AbortSignal) =>
    apiRequest<Flight>(`/flights/${flightId}`, { query: { cabinClass }, signal }),
};
