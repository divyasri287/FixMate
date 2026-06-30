/**
 * FixMate Design System — Theme Definitions
 *
 * Theme tokens consumed via `useTheme()`.
 * Expands the type to include secondary, accent, accentSoft, and white
 * which are required by the updated AuthButton / AuthInput components.
 */
export type Theme = {
  colors: {
    background: string;
    surface: string;
    surfaceSecondary: string;
    primary: string;
    secondary: string;
    primarySoft: string;
    accent: string;
    accentSoft: string;
    text: string;
    muted: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    white: string;
  };
};

export const darkTheme: Theme = {
  colors: {
    background:       '#0F172A',
    surface:          '#1E293B',
    surfaceSecondary: '#0F1A2E',
    primary:          '#6D28D9',
    secondary:        '#8B5CF6',
    primarySoft:      'rgba(109,40,217,0.12)',
    accent:           '#F59E0B',
    accentSoft:       'rgba(245,158,11,0.15)',
    text:             '#F8FAFC',
    muted:            '#94A3B8',
    border:           'rgba(255,255,255,0.08)',
    success:          '#22C55E',
    warning:          '#F59E0B',
    error:            '#EF4444',
    white:            '#FFFFFF',
  },
};

export const lightTheme: Theme = {
  colors: {
    background:       '#F8FAFC',
    surface:          '#FFFFFF',
    surfaceSecondary: '#F1F5F9',
    primary:          '#6D28D9',
    secondary:        '#8B5CF6',
    primarySoft:      'rgba(109,40,217,0.10)',
    accent:           '#F59E0B',
    accentSoft:       'rgba(245,158,11,0.12)',
    text:             '#0F172A',
    muted:            '#64748B',
    border:           'rgba(15,23,42,0.10)',
    success:          '#22C55E',
    warning:          '#D97706',
    error:            '#EF4444',
    white:            '#FFFFFF',
  },
};
