/**
 * Application-wide constants and configuration values
 */

export const LOCAL_STORAGE_KEYS = {
  USER_SESSION: 'sentinel_user_session',
  CONSENT_PREFERENCES: 'sentinel_consent_prefs',
  THEME: 'sentinel_theme',
} as const;

export const FORM_VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MIN_TEXT_ENTRY_LENGTH: 10,
  MAX_TEXT_ENTRY_LENGTH: 5000,
  VOICE_RECORDING_MIN_SECONDS: 10,
  VOICE_RECORDING_MAX_SECONDS: 120,
} as const;

/**
 * Theme colors used throughout the application
 */
export const THEME_COLORS = {
  PRIMARY: '#B7A996',      // Warm taupe
  BACKGROUND: '#F5F2EC',   // Cream
  SECONDARY: '#8C7864',    // Medium brown
  BORDER: '#D9D2C6',       // Light grey-taupe
  TEXT_DARK: '#4E4034',    // Dark brown
} as const;
