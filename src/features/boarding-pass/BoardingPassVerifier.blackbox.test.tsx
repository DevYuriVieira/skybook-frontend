import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'styled-components';
import { tokens } from '@/shared/theme/tokens';
import { useLocaleStore } from '@/core/i18n/localeStore';
import { boardingPassesApi } from '@/core/api/boardingPassesApi';
import { ApiClientError } from '@/core/api/httpClient';
import { BoardingPassVerifier } from './BoardingPassVerifier';

function renderVerifier(selectedPayload?: string | null) {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={tokens}>
        <BoardingPassVerifier selectedPayload={selectedPayload} />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

describe('BoardingPassVerifier black-box UI verification', () => {
  beforeEach(() => {
    useLocaleStore.setState({ locale: 'en' });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('keeps verify button disabled while blank and verifies authentic HMAC pass payload', async () => {
    const spy = vi.spyOn(boardingPassesApi, 'verifyQrPayload').mockResolvedValue({
      valid: true,
      bookingCode: 'SB9K2A',
      flightNumber: 'SB215',
      route: 'DXB-LAX',
      seatNumber: '12A',
      passCode: 'BP-01',
    });

    renderVerifier();

    const submitBtn = screen.getByRole('button', { name: /Verify Signature/i });
    expect(submitBtn).toBeDisabled();

    const input = screen.getByLabelText(/Verify SKYBOOK-V2 Boarding Pass Signature/i);
    fireEvent.change(input, {
      target: { value: '  SKYBOOK-V2|SB9K2A|SB215|DXB-LAX|12A|BP-01|sig  ' },
    });
    expect(submitBtn).toBeEnabled();
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText('Authentic HMAC-SHA256 Signature')).toBeInTheDocument();
    });
    expect(spy).toHaveBeenCalledWith('SKYBOOK-V2|SB9K2A|SB215|DXB-LAX|12A|BP-01|sig');
    expect(screen.getByText(/PNR SB9K2A/i)).toBeInTheDocument();
  });

  it('shows tampered warning on invalid signature and offline format fallback when API is unreachable', async () => {
    const spy = vi
      .spyOn(boardingPassesApi, 'verifyQrPayload')
      .mockResolvedValueOnce({
        valid: false,
        bookingCode: null,
        flightNumber: null,
        route: null,
        seatNumber: null,
        passCode: null,
      })
      .mockRejectedValueOnce(new ApiClientError(0, 'NETWORK_ERROR', 'Offline'));

    renderVerifier();
    const input = screen.getByLabelText(/Verify SKYBOOK-V2 Boarding Pass Signature/i);
    const submitBtn = screen.getByRole('button', { name: /Verify Signature/i });

    fireEvent.change(input, { target: { value: 'SKYBOOK-V2|BAD|PAYLOAD' } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText('Invalid or Tampered Signature')).toBeInTheDocument();
    });

    fireEvent.change(input, { target: { value: 'SKYBOOK-V2|SB9K2A|SB215|DXB-LAX|12A|BP-01|abc' } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(
        screen.getByText('Offline Format Valid · Start backend for cryptographic check')
      ).toBeInTheDocument();
    });
    expect(spy).toHaveBeenCalledTimes(2);
  });
});
