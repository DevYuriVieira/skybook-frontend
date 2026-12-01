import { CheckCircle2, Info, ShieldAlert, X } from 'lucide-react';
import styled, { keyframes } from 'styled-components';
import { type ToastTone, useToastStore } from '@/core/store/toastStore';

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Viewport = styled.div`
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: ${({ theme }) => theme.zIndex.toast};
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  max-width: min(380px, calc(100vw - 2rem));
  pointer-events: none;
`;

const ToastCard = styled.div<{ $tone: ToastTone }>`
  pointer-events: auto;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0.7rem;
  align-items: start;
  padding: 0.85rem 0.95rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.inkPrimary};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  border-left: 3px solid
    ${({ $tone, theme }) => {
      switch ($tone) {
        case 'success':
          return theme.colors.success;
        case 'warning':
          return theme.colors.warning;
        case 'danger':
          return theme.colors.danger;
        default:
          return theme.colors.copper;
      }
    }};
  box-shadow: ${({ theme }) => theme.shadows.elevated};
  animation: ${slideIn} 0.22s ${({ theme }) => theme.motion.easeOut};
`;

const ToastTitle = styled.div`
  font-size: 0.86rem;
  font-weight: 700;
  line-height: 1.3;
`;

const ToastDesc = styled.div`
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.inkSecondary};
  margin-top: 0.18rem;
  line-height: 1.45;
`;

const CloseBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.inkSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.inkPrimary};
    background: ${({ theme }) => theme.colors.sand};
  }
`;

function ToneIcon({ tone }: { tone: ToastTone }) {
  if (tone === 'success') {
    return <CheckCircle2 size={16} color="var(--sb-success)" aria-hidden="true" style={{ marginTop: 2 }} />;
  }
  if (tone === 'danger' || tone === 'warning') {
    return (
      <ShieldAlert
        size={16}
        color={tone === 'danger' ? 'var(--sb-danger)' : 'var(--sb-warning)'}
        aria-hidden="true"
        style={{ marginTop: 2 }}
      />
    );
  }
  return <Info size={16} color="var(--sb-copper)" aria-hidden="true" style={{ marginTop: 2 }} />;
}

export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <Viewport role="region" aria-label="Notifications" aria-live="polite" aria-relevant="additions text">
      {toasts.map((item) => (
        <ToastCard key={item.id} $tone={item.tone} role="status">
          <ToneIcon tone={item.tone} />
          <div>
            <ToastTitle>{item.title}</ToastTitle>
            {item.description && <ToastDesc>{item.description}</ToastDesc>}
          </div>
          <CloseBtn
            type="button"
            aria-label="Dismiss notification"
            onClick={() => dismiss(item.id)}
          >
            <X size={14} aria-hidden="true" />
          </CloseBtn>
        </ToastCard>
      ))}
    </Viewport>
  );
}
