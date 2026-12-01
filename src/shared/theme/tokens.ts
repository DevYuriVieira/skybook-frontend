import type { ThemeMode } from '@/core/store/themeStore';

const sharedScale = {
  fonts: {
    display: "'Fraunces', Georgia, serif",
    body: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  },
  radii: {
    xs: '4px',
    sm: '6px',
    md: '10px',
    lg: '16px',
    pill: '9999px',
  },
  spacing: {
    sectionY: 'clamp(4rem, 7vw, 6.5rem)',
    containerMax: '1320px',
  },
  zIndex: {
    base: 1,
    sticky: 40,
    overlay: 90,
    drawer: 120,
    modal: 200,
    toast: 300,
  },
  motion: {
    fast: '140ms',
    base: '220ms',
    editorial: '650ms',
    easeOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
} as const;

export interface SkybookTheme {
  mode: ThemeMode;
  colors: {
    paper: string;
    sand: string;
    sandDeep: string;
    card: string;
    borderHairline: string;
    borderSubtle: string;
    borderStrong: string;
    headerScrolledBg: string;

    navyDeep: string;
    navyMid: string;
    navyBorder: string;
    slate: string;
    mist: string;

    inkPrimary: string;
    inkSecondary: string;
    inkOnDark: string;
    inkOnDarkMuted: string;

    btnPrimaryBg: string;
    btnPrimaryHover: string;
    btnPrimaryInk: string;
    badgeNavyBg: string;
    badgeNavyInk: string;

    copper: string;
    copperHover: string;
    copperText: string;
    copperBg: string;
    champagne: string;

    seatAvailable: string;
    seatAvailBg: string;
    seatAvailBorder: string;
    seatSelected: string;
    seatHeld: string;
    seatBooked: string;
    seatBookedBg: string;
    seatBookedInk: string;
    seatBookedBorder: string;
    timelineCurrentBg: string;

    success: string;
    successBg: string;
    warning: string;
    warningBg: string;
    danger: string;
    dangerBg: string;
    dangerHoverBg: string;
  };
  fonts: typeof sharedScale.fonts;
  radii: typeof sharedScale.radii;
  zIndex: typeof sharedScale.zIndex;
  motion: typeof sharedScale.motion;
  shadows: {
    card: string;
    elevated: string;
    darkCard: string;
  };
  spacing: typeof sharedScale.spacing;
}

export const lightTokens: SkybookTheme = {
  mode: 'light',
  colors: {
    paper: '#FAF8F4',
    sand: '#F1ECE3',
    sandDeep: '#E6DFD3',
    card: '#FFFFFF',
    borderHairline: '#DDD5C8',
    borderSubtle: '#EDE7DC',
    borderStrong: '#C5BBAE',
    headerScrolledBg: 'rgba(250, 248, 244, 0.96)',

    navyDeep: '#0E1B2A',
    navyMid: '#16283E',
    navyBorder: 'rgba(220, 228, 236, 0.18)',
    slate: '#435A6E',
    mist: '#E6EEF4',

    inkPrimary: '#101B29',
    inkSecondary: '#475569',
    inkOnDark: '#F7F5F0',
    inkOnDarkMuted: '#B8C5D4',

    btnPrimaryBg: '#0E1B2A',
    btnPrimaryHover: '#16283E',
    btnPrimaryInk: '#F7F5F0',
    badgeNavyBg: '#0E1B2A',
    badgeNavyInk: '#F7F5F0',

    copper: '#B56E45',
    copperHover: '#9E5D37',
    copperText: '#924F2B',
    copperBg: '#F5E8DE',
    champagne: '#D7BC8D',

    seatAvailable: '#2B6291',
    seatAvailBg: '#EAF2F8',
    seatAvailBorder: '#93B5D1',
    seatSelected: '#B56E45',
    seatHeld: '#B7791F',
    seatBooked: '#8C99A8',
    seatBookedBg: '#E2E8F0',
    seatBookedInk: '#64748B',
    seatBookedBorder: '#CBD5E1',
    timelineCurrentBg: '#F9EFE7',

    success: '#176B4D',
    successBg: '#E6F4EE',
    warning: '#925A14',
    warningBg: '#FDF3E3',
    danger: '#B4232C',
    dangerBg: '#FCEBEC',
    dangerHoverBg: '#F8D7DA',
  },
  ...sharedScale,
  shadows: {
    card: '0 8px 28px rgba(14, 27, 42, 0.06)',
    elevated: '0 22px 54px rgba(14, 27, 42, 0.12)',
    darkCard: '0 20px 50px rgba(6, 12, 20, 0.36)',
  },
};

export const darkTokens: SkybookTheme = {
  mode: 'dark',
  colors: {
    paper: '#12171E',
    sand: '#181F29',
    sandDeep: '#202936',
    card: '#1B232E',
    borderHairline: '#2B3645',
    borderSubtle: '#232D3B',
    borderStrong: '#3C4B60',
    headerScrolledBg: 'rgba(18, 23, 30, 0.96)',

    navyDeep: '#0A1018',
    navyMid: '#131C28',
    navyBorder: 'rgba(216, 224, 234, 0.14)',
    slate: '#94A8BD',
    mist: '#1E2C3C',

    inkPrimary: '#EFECE5',
    inkSecondary: '#A8B3C1',
    inkOnDark: '#F4F1EA',
    inkOnDarkMuted: '#AEBACB',

    btnPrimaryBg: '#EFECE5',
    btnPrimaryHover: '#DDD6C8',
    btnPrimaryInk: '#12171E',
    badgeNavyBg: '#253447',
    badgeNavyInk: '#EFECE5',

    copper: '#C67F54',
    copperHover: '#D48E63',
    copperText: '#E2A77F',
    copperBg: '#2E221B',
    champagne: '#D7BC8D',

    seatAvailable: '#3B7CB3',
    seatAvailBg: '#1A2E42',
    seatAvailBorder: '#477FAE',
    seatSelected: '#C67F54',
    seatHeld: '#D19A3B',
    seatBooked: '#6E7D90',
    seatBookedBg: '#222B37',
    seatBookedInk: '#7E8D9F',
    seatBookedBorder: '#313E4E',
    timelineCurrentBg: '#2B2019',

    success: '#6DC8A2',
    successBg: '#142A23',
    warning: '#E6BA6C',
    warningBg: '#2C2314',
    danger: '#F29197',
    dangerBg: '#30181C',
    dangerHoverBg: '#3E1F25',
  },
  ...sharedScale,
  shadows: {
    card: '0 8px 24px rgba(3, 7, 13, 0.28)',
    elevated: '0 20px 48px rgba(3, 7, 13, 0.45)',
    darkCard: '0 20px 50px rgba(2, 5, 10, 0.52)',
  },
};

export const tokens = lightTokens;

export function getThemeTokens(mode: ThemeMode): SkybookTheme {
  return mode === 'dark' ? darkTokens : lightTokens;
}
