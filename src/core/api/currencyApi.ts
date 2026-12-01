import { apiRequest } from './httpClient';

export interface CurrencyRatesResponse {
  baseCurrency: string;
  rates: Record<string, number>;
  updatedAt: string;
}

export const currencyApi = {
  getRates: (signal?: AbortSignal) =>
    apiRequest<CurrencyRatesResponse>('/currencies/rates', { signal }),
};
