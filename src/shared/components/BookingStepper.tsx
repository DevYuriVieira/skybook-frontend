import styled from 'styled-components';
import { useTranslation } from '@/core/i18n/useTranslation';

const StepperNav = styled.nav`
  margin-bottom: 2rem;
`;

const StepperList = styled.ol`
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  flex-wrap: wrap;
`;

const StepItem = styled.li<{ $active: boolean; $done: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.44rem 0.9rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border: 1px solid
    ${({ $active, $done, theme }) =>
      $active
        ? theme.colors.btnPrimaryBg
        : $done
          ? 'rgba(23, 107, 77, 0.35)'
          : theme.colors.borderHairline};
  background: ${({ $active, $done, theme }) =>
    $active
      ? theme.colors.btnPrimaryBg
      : $done
        ? theme.colors.successBg
        : theme.colors.card};
  color: ${({ $active, $done, theme }) =>
    $active ? theme.colors.btnPrimaryInk : $done ? theme.colors.success : theme.colors.inkSecondary};

  @media (max-width: 400px) {
    padding: 0.38rem 0.65rem;
    font-size: 0.68rem;
  }
`;

const StepIndex = styled.span<{ $active: boolean }>`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  opacity: ${({ $active }) => ($active ? 0.85 : 0.75)};
`;

interface BookingStepperProps {
  currentStep: 1 | 2 | 3 | 4;
}

export function BookingStepper({ currentStep }: BookingStepperProps) {
  const { t } = useTranslation();
  const steps = [t.stepper.step1, t.stepper.step2, t.stepper.step3, t.stepper.step4];

  return (
    <StepperNav aria-label={t.stepper.aria}>
      <StepperList>
        {steps.map((label, idx) => {
          const stepNumber = idx + 1;
          const active = stepNumber === currentStep;
          const done = stepNumber < currentStep;
          return (
            <StepItem
              key={stepNumber}
              $active={active}
              $done={done}
              aria-current={active ? 'step' : undefined}
            >
              <StepIndex $active={active}>0{stepNumber}</StepIndex>
              <span>{label}</span>
              {done && <span className="sr-only"> {t.stepper.completed}</span>}
            </StepItem>
          );
        })}
      </StepperList>
    </StepperNav>
  );
}
