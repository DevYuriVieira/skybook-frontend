import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    color-scheme: ${({ theme }) => theme.mode};
    --sb-paper: ${({ theme }) => theme.colors.paper};
    --sb-sand: ${({ theme }) => theme.colors.sand};
    --sb-card: ${({ theme }) => theme.colors.card};
    --sb-border: ${({ theme }) => theme.colors.borderHairline};
    --sb-border-soft: ${({ theme }) => theme.colors.borderSubtle};
    --sb-ink: ${({ theme }) => theme.colors.inkPrimary};
    --sb-ink-muted: ${({ theme }) => theme.colors.inkSecondary};
    --sb-slate: ${({ theme }) => theme.colors.slate};
    --sb-copper-text: ${({ theme }) => theme.colors.copperText};
    --sb-copper: ${({ theme }) => theme.colors.copper};
    --sb-success: ${({ theme }) => theme.colors.success};
    --sb-warning: ${({ theme }) => theme.colors.warning};
    --sb-danger: ${({ theme }) => theme.colors.danger};
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    overflow-x: clip;
  }

  html, body, #root {
    min-height: 100%;
    overflow-x: clip;
    background-color: ${({ theme }) => theme.colors.paper};
    color: ${({ theme }) => theme.colors.inkPrimary};
    font-family: ${({ theme }) => theme.fonts.body};
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    transition: background-color 0.22s ease, color 0.22s ease;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button, input, select, textarea {
    font-family: inherit;
  }

  button {
    cursor: pointer;
  }

  img {
    display: block;
    max-width: 100%;
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.copper};
    outline-offset: 3px;
    border-radius: 3px;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;
