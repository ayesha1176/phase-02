'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ThemeProvider as NextThemesProvider, useTheme as useNextTheme } from 'next-themes';
import { themeService } from '@/services/theme';

interface ThemeContextProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  initialized: boolean;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export function ThemeProvider({
  children,
  ...props
}: {
  children: ReactNode;
  [key: string]: any
}) {
  return (
    <NextThemesProvider {...props}>
      <ThemeContextProvider>{children}</ThemeContextProvider>
    </NextThemesProvider>
  );
}

function ThemeContextProvider({ children }: { children: ReactNode }) {
  const { theme: nextTheme, setTheme: setNextTheme } = useNextTheme();
  const [mounted, setMounted] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Load theme preferences on mount
    const loadThemePreferences = async () => {
      try {
        const prefs = await themeService.getUserPreferences();
        if (prefs.theme) {
          setNextTheme(prefs.theme);
        }
      } catch (error) {
        console.error('Failed to load theme preferences:', error);
        // Use default theme if loading fails
      } finally {
        setInitialized(true);
      }
    };

    loadThemePreferences();
  }, []);

  const setTheme = async (theme: 'light' | 'dark') => {
    setNextTheme(theme);

    // Update theme preference in backend
    try {
      await themeService.updateTheme(theme);
    } catch (error) {
      console.error('Failed to save theme preference:', error);
      // Continue with UI update even if backend update fails
    }
  };

  const toggleTheme = async () => {
    const newTheme = nextTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  const contextValue: ThemeContextProps = {
    theme: (nextTheme as 'light' | 'dark') || 'light',
    setTheme,
    toggleTheme,
    initialized,
  };

  if (!mounted) {
    return <div />; // Render nothing during SSR
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export { useNextTheme };