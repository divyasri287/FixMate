/**
 * FixMate Design System — Color Tokens
 *
 * Single source of truth for all colours used across the app.
 * Grouped by semantic role to ensure consistent usage.
 */
export const Colors = {
  // ── Brand ──────────────────────────────────────────────────────
  primary:     '#6D28D9',
  secondary:   '#8B5CF6',
  primarySoft: 'rgba(109,40,217,0.12)',

  // ── Accent ─────────────────────────────────────────────────────
  accent:     '#F59E0B',
  accentSoft: 'rgba(245,158,11,0.15)',

  // ── Dark backgrounds  (auth / dark-mode screens) ───────────────
  background:       '#0F172A',
  surface:          '#1E293B',
  surfaceSecondary: '#0F1A2E',
  surfaceSoft:      'rgba(255,255,255,0.06)',

  // ── Light backgrounds (home / card surfaces) ───────────────────
  backgroundLight:       '#F8FAFC',
  surfaceLight:          '#FFFFFF',
  surfaceLightSecondary: '#F1F5F9',

  // ── Text — on dark background ──────────────────────────────────
  text:          '#F8FAFC',
  textSecondary: '#94A3B8',
  textPrimary:   '#F8FAFC', // legacy alias kept for existing screens

  // ── Text — on light background ─────────────────────────────────
  textDark:          '#0F172A',
  textSecondaryDark: '#64748B',
  muted:             '#64748B',

  // ── Borders ────────────────────────────────────────────────────
  border:      'rgba(255,255,255,0.08)',
  borderLight: 'rgba(15,23,42,0.10)',

  // ── Status ─────────────────────────────────────────────────────
  success: '#22C55E',
  warning: '#F59E0B',
  error:   '#EF4444',

  // ── Utility ────────────────────────────────────────────────────
  white: '#FFFFFF',
  black: '#000000',
  dark:  '#0F172A',
};
