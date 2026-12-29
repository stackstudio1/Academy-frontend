import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type ThemeMode = 'light' | 'dark';

export interface ThemeTransitionInfo {
  active: boolean;
  direction: 'expand' | 'contract';
  origin: { x: number; y: number };
  targetTheme: ThemeMode;
}

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  isThemeTransitioning: boolean;
  transitionInfo: ThemeTransitionInfo | null;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  setTheme: (mode: ThemeMode, origin?: { x: number; y: number }) => void;
  commitThemeSwap: (mode: ThemeMode) => void;
  onTransitionComplete: () => void;
}

const STORAGE_KEY = 'mindwash_theme_mode';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage read errors
  }
  return 'light';
}

function resolveOrigin(providedOrigin?: { x: number; y: number }): { x: number; y: number } {
  if (providedOrigin && Number.isFinite(providedOrigin.x) && Number.isFinite(providedOrigin.y)) {
    return providedOrigin;
  }
  if (typeof document !== 'undefined') {
    const el = document.querySelector('[data-theme-current]');
    if (el) {
      const rect = el.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
  }
  return {
    x: typeof window !== 'undefined' ? window.innerWidth - 60 : 200,
    y: 35,
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [isThemeTransitioning, setIsThemeTransitioning] = useState(false);
  const [transitionInfo, setTransitionInfo] = useState<ThemeTransitionInfo | null>(null);

  // Apply data-theme attribute on initial mount and listen to system prefers-color-scheme changes
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;

    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === 'dark' || saved === 'light') return;
      } catch {
        // Ignore storage read errors
      }
      const nextTheme: ThemeMode = e.matches ? 'dark' : 'light';
      root.setAttribute('data-theme', nextTheme);
      root.style.colorScheme = nextTheme;
      setThemeState(nextTheme);
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, []);

  // Save to localStorage whenever theme changes
  const persistTheme = (mode: ThemeMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Storage unavailable
    }
  };

  const commitThemeSwap = useCallback((mode: ThemeMode) => {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
    root.style.colorScheme = mode;
    setThemeState(mode);
    persistTheme(mode);
  }, []);

  const onTransitionComplete = useCallback(() => {
    setTransitionInfo(null);
    setIsThemeTransitioning(false);
  }, []);

  const setThemeWithTransition = useCallback(
    (targetMode: ThemeMode, providedOrigin?: { x: number; y: number }) => {
      if (targetMode === theme) return;
      if (isThemeTransitioning) return; // Guard against rapid clicking / race conditions during animation

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Accessibility: strictly respect prefers-reduced-motion with instant swap
      if (prefersReducedMotion) {
        commitThemeSwap(targetMode);
        return;
      }

      const origin = resolveOrigin(providedOrigin);
      const direction: 'expand' | 'contract' = targetMode === 'dark' ? 'expand' : 'contract';

      setIsThemeTransitioning(true);

      setTransitionInfo({
        active: true,
        direction,
        origin,
        targetTheme: targetMode,
      });
    },
    [theme, isThemeTransitioning, commitThemeSwap]
  );

  const toggleTheme = useCallback(
    (providedOrigin?: { x: number; y: number }) => {
      const nextMode: ThemeMode = theme === 'light' ? 'dark' : 'light';
      setThemeWithTransition(nextMode, providedOrigin);
    },
    [theme, setThemeWithTransition]
  );

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        isThemeTransitioning,
        transitionInfo,
        toggleTheme,
        setTheme: setThemeWithTransition,
        commitThemeSwap,
        onTransitionComplete,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
