import { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext({ theme: 'light', toggle: () => {} });

// Light palette applied as inline vars on <html> (beats Tailwind's @theme defaults).
const LIGHT = {
  // Neutral product palette with the supplied logo red reserved for primary actions.
  '--color-canvas': 'oklch(0.985 0.003 110)',
  '--color-surface': 'oklch(0.965 0.005 110)',
  '--color-surface-2': 'oklch(0.93 0.008 110)',
  '--color-border': 'oklch(0.88 0.010 110)',
  '--color-ink': 'oklch(0.24 0.02 150)',
  '--color-muted': 'oklch(0.46 0.02 150)',
  '--color-faint': 'oklch(0.62 0.015 150)',
  '--color-primary': 'oklch(0.585 0.230 27)',
  '--color-primary-ink': 'oklch(0.990 0.004 25)',
  '--color-primary-dim': 'oklch(0.84 0.075 27)',
  '--color-accent': 'oklch(0.52 0.15 60)',
  '--color-accent-ink': 'oklch(0.99 0.01 60)',
  '--color-utiliq': 'oklch(0.560 0.145 150)',
  '--color-alita': 'oklch(0.540 0.130 225)',
  '--color-lisa': 'oklch(0.555 0.150 62)',
  '--grid-line': 'oklch(0 0 0 / 0.05)',
  '--aurora-opacity': '0.12',
};

const applyLightTheme = () => {
  const root = document.documentElement;
  root.dataset.theme = 'light';
  root.style.colorScheme = 'light';
  for (const [k, v] of Object.entries(LIGHT)) root.style.setProperty(k, v);
  localStorage.removeItem('aequitas-theme');
};

export function ThemeProvider({ children }) {
  useEffect(() => {
    applyLightTheme();
  }, []);

  return <ThemeContext.Provider value={{ theme: 'light', toggle: applyLightTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
