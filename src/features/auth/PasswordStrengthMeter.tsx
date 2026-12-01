import { Check } from 'lucide-react';
import styled from 'styled-components';
import { useTranslation } from '@/core/i18n/useTranslation';

interface PasswordStrengthMeterProps {
  password: string;
}

const MeterWrap = styled.div`
  margin-top: 0.45rem;
  padding: 0.65rem 0.75rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.sand};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.74rem;
  margin-bottom: 0.4rem;
`;

const BarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.3rem;
`;

const BarSeg = styled.div<{ $filled: boolean; $color: string }>`
  height: 4px;
  border-radius: 999px;
  background: ${({ $filled, $color, theme }) => ($filled ? $color : theme.colors.sandDeep)};
  transition: background-color 0.28s ease;
`;

const RulesGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.75rem;
  margin-top: 0.5rem;
`;

const RuleItem = styled.span<{ $met: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.7rem;
  font-weight: ${({ $met }) => ($met ? 700 : 500)};
  color: ${({ $met, theme }) => ($met ? theme.colors.success : theme.colors.slate)};
  transition: color 0.2s ease;
`;

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const { t } = useTranslation();

  const rules = [
    { label: t.auth.ruleLength, met: password.length >= 8 },
    { label: t.auth.ruleUpper, met: /[A-Z]/.test(password) },
    { label: t.auth.ruleNumber, met: /\d/.test(password) },
    { label: t.auth.ruleSymbol, met: /[^A-Za-z0-9]/.test(password) },
  ];

  const score = password.length === 0 ? 0 : rules.filter((r) => r.met).length;

  const meta =
    score <= 1
      ? { text: t.auth.strengthWeak, color: 'var(--sb-danger)' }
      : score === 2
        ? { text: t.auth.strengthFair, color: '#D19A3B' }
        : score === 3
          ? { text: t.auth.strengthStrong, color: 'var(--sb-copper)' }
          : { text: t.auth.strengthElite, color: 'var(--sb-success)' };

  return (
    <MeterWrap aria-live="polite">
      <HeaderRow>
        <span style={{ color: 'var(--sb-slate)', fontWeight: 600 }}>{t.auth.strengthLabel}</span>
        {password.length > 0 && (
          <span style={{ color: meta.color, fontWeight: 700 }}>{meta.text}</span>
        )}
      </HeaderRow>

      <BarGrid aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <BarSeg key={step} $filled={score >= step} $color={meta.color} />
        ))}
      </BarGrid>

      <RulesGrid>
        {rules.map((rule) => (
          <RuleItem key={rule.label} $met={rule.met}>
            <Check size={11} aria-hidden="true" style={{ opacity: rule.met ? 1 : 0.35 }} />
            {rule.label}
          </RuleItem>
        ))}
      </RulesGrid>
    </MeterWrap>
  );
}
