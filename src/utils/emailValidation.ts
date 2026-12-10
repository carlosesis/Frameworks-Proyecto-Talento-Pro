const COMMON_EMAIL_PROVIDERS = new Set([
  'gmail.com', 'googlemail.com',
  'hotmail.com', 'hotmail.es', 'hotmail.co.uk',
  'outlook.com', 'outlook.es', 'outlook.com.es', 'live.com', 'live.es', 'msn.com',
  'yahoo.com', 'yahoo.es', 'yahoo.co.uk', 'ymail.com',
  'icloud.com', 'me.com', 'mac.com',
  'proton.me', 'protonmail.com', 'pm.me',
  'aol.com', 'gmx.com', 'gmx.es', 'mail.com', 'fastmail.com'
]);

export function isValidEmailFormat(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.trim());
}

export function isSupportedEmailAddress(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  const match = normalized.match(/^[^\s@]+@([^\s@]+)$/);
  if (!match || !isValidEmailFormat(normalized)) return false;
  return COMMON_EMAIL_PROVIDERS.has(match[1]);
}

export const EMAIL_PROVIDER_HINT = 'Usa un correo de Gmail, Hotmail, Outlook, Yahoo, iCloud, Proton Mail u otro proveedor compatible.';
