import styled from 'styled-components';
import { Utensils, Sparkles } from 'lucide-react';
import { useTranslation } from '@/core/i18n/useTranslation';
import {
  useBookingStore,
  type GroundPrivilege,
  type MealPreference,
} from '@/core/store/bookingStore';
import { Eyebrow, SurfaceCard } from '@/shared/components/Primitives';

const OptionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.6rem;
`;

const ChoiceBtn = styled.button<{ $active: boolean }>`
  text-align: left;
  padding: 0.72rem 0.85rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1.5px solid
    ${({ $active, theme }) => ($active ? theme.colors.copper : theme.colors.borderHairline)};
  background: ${({ $active, theme }) => ($active ? theme.colors.sand : theme.colors.paper)};
  color: ${({ theme }) => theme.colors.inkPrimary};
  font-size: 0.82rem;
  font-weight: 600;
  transition: all 0.16s ease;
`;

export function OnboardPreferencesPanel() {
  const { t } = useTranslation();
  const { mealPreference, groundPrivilege, setOnboardPreferences } = useBookingStore();

  const mealOptions: Array<{ value: MealPreference; label: string }> = [
    { value: 'SEASONAL_TASTING', label: t.preferences.mealSeasonal },
    { value: 'PLANT_BASED', label: t.preferences.mealPlant },
    { value: 'HALAL_ARABIAN', label: t.preferences.mealHalal },
    { value: 'JAPANESE_KAISEKI', label: t.preferences.mealKaiseki },
    { value: 'MEDITERRANEAN', label: t.preferences.mealMediterranean },
  ];

  const groundOptions: Array<{ value: GroundPrivilege; label: string }> = [
    { value: 'LOUNGE_ACCESS', label: t.preferences.groundLounge },
    { value: 'CHAUFFEUR_TRANSFER', label: t.preferences.groundChauffeur },
    { value: 'FAST_TRACK', label: t.preferences.groundFastTrack },
  ];

  return (
    <SurfaceCard style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div>
        <Eyebrow>{t.preferences.eyebrow}</Eyebrow>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.45rem', fontWeight: 500, marginTop: '0.25rem' }}>
          {t.preferences.heading}
        </h2>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--sb-slate)', marginBottom: '0.5rem' }}>
          <Utensils size={13} aria-hidden="true" />
          {t.preferences.mealLabel}
        </div>
        <OptionGrid role="radiogroup" aria-label={t.preferences.mealLabel}>
          {mealOptions.map((opt) => (
            <ChoiceBtn
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={mealPreference === opt.value}
              $active={mealPreference === opt.value}
              onClick={() => setOnboardPreferences(opt.value, groundPrivilege)}
            >
              {opt.label}
            </ChoiceBtn>
          ))}
        </OptionGrid>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--sb-slate)', marginBottom: '0.5rem' }}>
          <Sparkles size={13} aria-hidden="true" />
          {t.preferences.groundLabel}
        </div>
        <OptionGrid role="radiogroup" aria-label={t.preferences.groundLabel}>
          {groundOptions.map((opt) => (
            <ChoiceBtn
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={groundPrivilege === opt.value}
              $active={groundPrivilege === opt.value}
              onClick={() => setOnboardPreferences(mealPreference, opt.value)}
            >
              {opt.label}
            </ChoiceBtn>
          ))}
        </OptionGrid>
      </div>
    </SurfaceCard>
  );
}
