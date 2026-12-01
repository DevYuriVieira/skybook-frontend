import { useId, useRef } from 'react';
import { X } from 'lucide-react';
import styled from 'styled-components';
import { useFocusTrap } from '@/shared/hooks/useFocusTrap';
import { DangerButton, Eyebrow, GhostButton, PrimaryButton } from './Primitives';

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.modal};
  background: rgba(10, 16, 24, 0.72);
  display: grid;
  place-items: center;
  padding: 1.5rem;
`;

const DialogPanel = styled.div`
  width: min(480px, 100%);
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.inkPrimary};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  box-shadow: ${({ theme }) => theme.shadows.elevated};
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
`;

const DialogTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.55rem;
  font-weight: 500;
  line-height: 1.15;
  margin-top: 0.3rem;
`;

const DialogBody = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.inkSecondary};
  line-height: 1.6;
`;

const PolicyNote = styled.div`
  padding: 0.85rem 1rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.sand};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.inkPrimary};
  line-height: 1.5;
`;

const ActionsRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.65rem;
  flex-wrap: wrap;
  margin-top: 0.4rem;
`;

const CloseIconBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  background: transparent;
  color: ${({ theme }) => theme.colors.inkSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.inkPrimary};
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }
`;

interface ConfirmDialogProps {
  open: boolean;
  eyebrow?: string;
  title: string;
  description: string;
  policySummary?: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  eyebrow = 'Confirm Action',
  title,
  description,
  policySummary,
  confirmLabel,
  cancelLabel = 'Keep Reservation',
  destructive = false,
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const titleId = useId();
  const descId = useId();

  useFocusTrap(panelRef, {
    active: open,
    onEscape: busy ? undefined : onCancel,
    lockScroll: true,
  });

  if (!open) {
    return null;
  }

  const ConfirmBtn = destructive ? DangerButton : PrimaryButton;

  return (
    <Backdrop
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !busy) {
          onCancel();
        }
      }}
    >
      <DialogPanel
        ref={panelRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <HeaderRow>
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <DialogTitle id={titleId}>{title}</DialogTitle>
          </div>
          <CloseIconBtn
            type="button"
            aria-label="Close confirmation dialog"
            disabled={busy}
            onClick={onCancel}
          >
            <X size={16} aria-hidden="true" />
          </CloseIconBtn>
        </HeaderRow>

        <DialogBody id={descId}>{description}</DialogBody>
        {policySummary && <PolicyNote>{policySummary}</PolicyNote>}

        <ActionsRow>
          <GhostButton type="button" disabled={busy} onClick={onCancel}>
            {cancelLabel}
          </GhostButton>
          <ConfirmBtn type="button" disabled={busy} onClick={onConfirm}>
            {busy ? 'Processing...' : confirmLabel}
          </ConfirmBtn>
        </ActionsRow>
      </DialogPanel>
    </Backdrop>
  );
}
