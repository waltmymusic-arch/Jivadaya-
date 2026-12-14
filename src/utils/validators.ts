/** Form validators shared by checkout / sign in. Each returns an error message, or '' when the value is fine. */

// local@domain.tld : real characters only, at least one dot in the domain, TLD of 2+ letters, no double dots.
const EMAIL_RX = /^[a-z0-9](?:[a-z0-9._%+-]{0,62}[a-z0-9])?@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;

// Typos of the big providers, so "name@gmial.com" is caught instead of silently accepted.
const DOMAIN_FIXES: Record<string, string> = {
  'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com', 'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com', 'gmaill.com': 'gmail.com',
  'gmail.cm': 'gmail.com', 'gmail.om': 'gmail.com', 'gmeil.com': 'gmail.com',
  'yaho.com': 'yahoo.com', 'yahooo.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'yahoo.co': 'yahoo.com',
  'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hotmai.com': 'hotmail.com',
  'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'iclod.com': 'icloud.com', 'icloud.con': 'icloud.com',
};

export function validateEmail(raw: string): string {
  const v = (raw || '').trim();
  if (!v) return 'Please enter your email address.';
  if (/\s/.test(v)) return 'Email address cannot contain spaces.';
  if (!v.includes('@')) return 'Email address must contain "@".';
  if (v.includes('..')) return 'Email address cannot contain two dots in a row.';
  if (!EMAIL_RX.test(v)) {
    const domain = v.split('@')[1] || '';
    if (!domain.includes('.')) return 'Email domain looks incomplete (for example name@gmail.com).';
    return 'Please enter a valid email address (for example name@gmail.com).';
  }
  const domain = v.split('@')[1].toLowerCase();
  if (DOMAIN_FIXES[domain]) return `Did you mean ${v.split('@')[0]}@${DOMAIN_FIXES[domain]}?`;
  return '';
}

/** Indian mobile: 10 digits starting 6-9, optional +91 / 91 / 0 prefix, spaces and dashes allowed. */
export function validatePhone(raw: string): string {
  const v = (raw || '').trim();
  if (!v) return 'Please enter your mobile number.';
  if (/[^\d+\s-]/.test(v)) return 'Mobile number can only contain digits.';
  let d = v.replace(/[\s-]/g, '').replace(/^\+/, '');
  if (d.startsWith('91') && d.length === 12) d = d.slice(2);
  else if (d.startsWith('0') && d.length === 11) d = d.slice(1);
  if (d.length !== 10) return 'Enter a 10-digit mobile number.';
  if (!/^[6-9]\d{9}$/.test(d)) return 'Mobile number must start with 6, 7, 8 or 9.';
  if (/^(\d)\1{9}$/.test(d)) return 'Please enter a real mobile number.';
  return '';
}

export function validateName(raw: string): string {
  const v = (raw || '').trim();
  if (!v) return 'Please enter your full name.';
  if (v.length < 2) return 'Name is too short.';
  if (!/\p{L}/u.test(v) || /[0-9@#$%^&*()_+=<>{}\[\]\\|/~`]/.test(v)) return 'Name can only contain letters.';
  return '';
}

export function validatePassword(raw: string, creating: boolean): string {
  const v = raw || '';
  if (!v) return creating ? 'Please create a password.' : 'Please enter your password.';
  if (creating && v.length < 6) return 'Password must be at least 6 characters.';
  return '';
}

/** Indian PIN code: 6 digits, not starting with 0. Other countries only need something filled in. */
export function validatePin(raw: string, country = 'India'): string {
  const v = (raw || '').trim();
  if (!v) return 'Please enter the PIN / ZIP code.';
  if (/^india$/i.test((country || '').trim()) || !country) {
    if (!/^[1-9]\d{5}$/.test(v)) return 'PIN code must be 6 digits.';
  }
  return '';
}

export function validateRequired(raw: string, label: string): string {
  return (raw || '').trim() ? '' : `Please enter ${label}.`;
}
