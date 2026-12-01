import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { tokens } from '@/shared/theme/tokens';
import { ConfirmDialog } from './ConfirmDialog';

describe('ConfirmDialog', () => {
  it('renders accessible alertdialog and handles confirm and escape cancel', () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();

    render(
      <ThemeProvider theme={tokens}>
        <ConfirmDialog
          open
          title="Cancel reservation SB429K?"
          description="Seats 12A and 12B will be released."
          policySummary="Boarding passes are invalidated immediately."
          confirmLabel="Confirm Cancellation"
          destructive
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      </ThemeProvider>
    );

    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    expect(screen.getByText(/Boarding passes are invalidated/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Confirm Cancellation' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
