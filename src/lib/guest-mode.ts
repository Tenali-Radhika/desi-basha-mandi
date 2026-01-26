// Guest mode utilities

export interface GuestUser {
  id: 'guest';
  phoneNumber: 'guest';
  name: 'Guest User';
  isVendor: false;
  language: string;
}

export function isGuestMode(): boolean {
  if (typeof window === 'undefined') return false;
  const token = document.cookie
    .split('; ')
    .find((row) => row.startsWith('session_token='))
    ?.split('=')[1];
  return !token || token === 'guest';
}

export function getGuestUser(language: string = 'en'): GuestUser {
  return {
    id: 'guest',
    phoneNumber: 'guest',
    name: 'Guest User',
    isVendor: false,
    language,
  };
}

export function enableGuestMode(language: string = 'en') {
  if (typeof window === 'undefined') return;
  document.cookie = `session_token=guest; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
  localStorage.setItem('guest_language', language);
}

export function disableGuestMode() {
  if (typeof window === 'undefined') return;
  document.cookie = 'session_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  localStorage.removeItem('guest_language');
}

// Guest mode feature limitations
export const GUEST_FEATURES = {
  canViewPrices: true,
  canTranslate: true,
  canViewProfile: false,
  canNegotiate: false,
  canSavePreferences: false,
  canCreateAlerts: false,
} as const;

export function canUseFeature(feature: keyof typeof GUEST_FEATURES): boolean {
  if (!isGuestMode()) return true;
  return GUEST_FEATURES[feature];
}
