import type { CabinClass } from '@/core/types/api';

const FEATURE_LABELS_PT: Record<string, string> = {
  THE_RESIDENCE: 'The Residence',
  PRIVATE_SHOWER: 'Chuveiro Privativo',
  DOUBLE_BED: 'Cama de Casal',
  WINDOW: 'Janela',
  FIRST_SUITE: 'Suíte Primeira',
  LIE_FLAT: '180° Lie-Flat',
  DIRECT_AISLE: 'Acesso Direto ao Corredor',
  EXTRA_LEGROOM: 'Espaço Extra para Pernas',
  RECLINE: 'Reclinação Ampliada',
  STANDARD: 'Padrão',
  AISLE: 'Corredor',
  EXIT_ROW: 'Saída de Emergência',
  BULKHEAD: 'Divisória Frontal',
  BASSINET_ZONE: 'Área de Berço',
};

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(minutes: number): string {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hrs}h ${String(mins).padStart(2, '0')}m`;
}

export function formatTimeUtc(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  });
}

export function formatDateShort(iso: string, locale: 'en' | 'pt' = 'en'): string {
  return new Date(iso).toLocaleDateString(locale === 'pt' ? 'pt-BR' : 'en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatCabinLabel(cabin: CabinClass | string, locale: 'en' | 'pt' = 'en'): string {
  if (locale === 'pt') {
    switch (cabin) {
      case 'FIRST':
        return 'Primeira Classe · The Residence';
      case 'BUSINESS':
        return 'Suíte Executiva';
      case 'PREMIUM_ECONOMY':
        return 'Econômica Premium';
      default:
        return 'Econômica';
    }
  }
  switch (cabin) {
    case 'FIRST':
      return 'First · The Residence';
    case 'BUSINESS':
      return 'Business Suite';
    case 'PREMIUM_ECONOMY':
      return 'Premium Economy';
    default:
      return 'Economy';
  }
}

export function formatFeatureLabel(feature: string, locale: 'en' | 'pt' = 'en'): string {
  if (locale === 'pt' && FEATURE_LABELS_PT[feature]) {
    return FEATURE_LABELS_PT[feature];
  }
  return feature
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
