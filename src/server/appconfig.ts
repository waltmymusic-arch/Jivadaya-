import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { db, dataDir, now } from './db';

/**
 * Integration settings (API keys etc.) managed from Admin > Configuration.
 *
 * - Values are stored encrypted (AES-256-GCM) in the admin database, never in plain text.
 * - The encryption key comes from CONFIG_ENCRYPTION_KEY (recommended on the live server) or, if that is not set,
 *   is generated once and kept in a `config.key` file inside the data folder (back it up with the database).
 * - Every reader calls getConfig(NAME): a value saved in the admin wins, otherwise the server environment variable
 *   of the same name is used. So existing .env.local setups keep working.
 */

export interface ConfigField {
  key: string;
  label: string;
  secret: boolean;
  placeholder?: string;
  help?: string;
}
export interface ConfigGroup {
  id: string;
  title: string;
  description: string;
  /** 'live' = the website already uses these. 'planned' = saved here for a feature that is not built yet. */
  state: 'live' | 'planned';
  link?: { label: string; href: string };
  testable?: 'email';
  fields: ConfigField[];
}

export const CONFIG_GROUPS: ConfigGroup[] = [
  {
    id: 'email',
    title: 'Email sending (Resend)',
    description: 'Sends the 6-digit verification code for sign-up and forgot password. Without it, customers cannot sign up on the live site.',
    state: 'live',
    link: { label: 'Open resend.com', href: 'https://resend.com' },
    testable: 'email',
    fields: [
      { key: 'RESEND_API_KEY', label: 'Resend API key', secret: true, placeholder: 're_xxxxxxxxxxxxxxxx', help: 'Resend dashboard > API Keys > Create.' },
      { key: 'MAIL_FROM', label: 'Send emails from', secret: false, placeholder: 'Jivadaya <noreply@jivadaya.org>', help: 'Must use a domain you have verified in Resend.' },
    ],
  },
  {
    id: 'google',
    title: 'Google sign-in',
    description: 'Turns on the "Continue with Google" button on Login and Sign In.',
    state: 'live',
    link: { label: 'Open Google Cloud Console', href: 'https://console.cloud.google.com/apis/credentials' },
    fields: [
      {
        key: 'GOOGLE_CLIENT_ID',
        label: 'Google OAuth Client ID',
        secret: false,
        placeholder: '1234567890-abc.apps.googleusercontent.com',
        help: 'Credentials > OAuth client ID > Web application. Add your website address under "Authorized JavaScript origins". No client secret is needed.',
      },
    ],
  },
  {
    id: 'ai',
    title: 'Vedic AI (Gemini)',
    description: 'Powers the "Ask Vedic AI" answers. Without it the site shows its built-in answers.',
    state: 'live',
    link: { label: 'Open Google AI Studio', href: 'https://aistudio.google.com/app/apikey' },
    fields: [{ key: 'GEMINI_API_KEY', label: 'Gemini API key', secret: true, placeholder: 'AIza…', help: 'Google AI Studio > Get API key.' }],
  },
  {
    id: 'razorpay',
    title: 'Payments: Razorpay',
    description: 'Online payments are not connected yet. Keys saved here will be used when payments are built.',
    state: 'planned',
    link: { label: 'Open Razorpay dashboard', href: 'https://dashboard.razorpay.com/app/keys' },
    fields: [
      { key: 'RAZORPAY_KEY_ID', label: 'Key ID', secret: false, placeholder: 'rzp_live_…' },
      { key: 'RAZORPAY_KEY_SECRET', label: 'Key secret', secret: true },
      { key: 'RAZORPAY_WEBHOOK_SECRET', label: 'Webhook secret', secret: true },
    ],
  },
  {
    id: 'ccavenue',
    title: 'Payments: CCAvenue',
    description: 'Not connected yet. Use this instead of Razorpay if CCAvenue is your gateway.',
    state: 'planned',
    link: { label: 'Open CCAvenue', href: 'https://dashboard.ccavenue.com' },
    fields: [
      { key: 'CCAVENUE_MERCHANT_ID', label: 'Merchant ID', secret: false },
      { key: 'CCAVENUE_ACCESS_CODE', label: 'Access code', secret: true },
      { key: 'CCAVENUE_WORKING_KEY', label: 'Working key', secret: true },
    ],
  },
  {
    id: 'shipping',
    title: 'Shipping (Delhivery)',
    description: 'Not connected yet. Delivery is currently a fixed fee.',
    state: 'planned',
    link: { label: 'Open Delhivery', href: 'https://www.delhivery.com' },
    fields: [{ key: 'DELHIVERY_API_TOKEN', label: 'API token', secret: true }],
  },
  {
    id: 'sms',
    title: 'SMS / WhatsApp codes',
    description: 'Not connected yet. For verifying mobile numbers (MSG91, Twilio, etc.).',
    state: 'planned',
    fields: [
      { key: 'SMS_API_KEY', label: 'SMS provider API key', secret: true },
      { key: 'SMS_SENDER_ID', label: 'Sender ID', secret: false, placeholder: 'JIVADY' },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description: 'Not connected yet. Google Analytics measurement ID.',
    state: 'planned',
    fields: [{ key: 'GA_MEASUREMENT_ID', label: 'Measurement ID', secret: false, placeholder: 'G-XXXXXXXXXX' }],
  },
];

const ALL_FIELDS = new Map(CONFIG_GROUPS.flatMap((g) => g.fields.map((f) => [f.key, f] as const)));

/* ---------------- encryption ---------------- */

let cachedKey: Buffer | null = null;
function encKey(): Buffer {
  if (cachedKey) return cachedKey;
  const fromEnv = process.env.CONFIG_ENCRYPTION_KEY;
  if (fromEnv) {
    cachedKey = crypto.createHash('sha256').update(fromEnv).digest();
    return cachedKey;
  }
  const file = path.join(dataDir(), 'config.key');
  if (!fs.existsSync(file)) fs.writeFileSync(file, crypto.randomBytes(32).toString('hex'), { mode: 0o600 });
  cachedKey = crypto.createHash('sha256').update(fs.readFileSync(file, 'utf8').trim()).digest();
  return cachedKey;
}

function encrypt(plain: string): string {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', encKey(), iv);
  const enc = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
  return `v1:${iv.toString('hex')}:${c.getAuthTag().toString('hex')}:${enc.toString('hex')}`;
}

function decrypt(stored: string): string | null {
  try {
    const [v, iv, tag, data] = stored.split(':');
    if (v !== 'v1') return null;
    const d = crypto.createDecipheriv('aes-256-gcm', encKey(), Buffer.from(iv, 'hex'));
    d.setAuthTag(Buffer.from(tag, 'hex'));
    return Buffer.concat([d.update(Buffer.from(data, 'hex')), d.final()]).toString('utf8');
  } catch {
    return null; // wrong key or damaged value
  }
}

function ensureTable() {
  db().exec(`CREATE TABLE IF NOT EXISTS app_config (
    key        TEXT PRIMARY KEY,
    value      TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    updated_by TEXT
  )`);
}

/* ---------------- read / write ---------------- */

/** Value saved in the admin, else the environment variable of the same name, else ''. */
export function getConfig(key: string): string {
  try {
    ensureTable();
    const row = db().prepare('SELECT value FROM app_config WHERE key = ?').get(key);
    if (row) {
      const v = decrypt(row.value);
      if (v) return v;
    }
  } catch {
    /* fall through to env */
  }
  return (process.env[key] || (key === 'GOOGLE_CLIENT_ID' ? process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID : '') || '').trim();
}

export interface ConfigStatus {
  key: string;
  source: 'admin' | 'server' | 'unset';
  /** Plain value for non-secret fields; masked ("••••1234") for secrets; '' when unset. */
  display: string;
  updatedAt?: string;
}

const mask = (v: string) => (v.length <= 8 ? '••••••••' : `••••••••${v.slice(-4)}`);

export function configStatus(): ConfigStatus[] {
  ensureTable();
  const rows = new Map<string, { value: string; updated_at: string }>(
    db().prepare('SELECT key, value, updated_at FROM app_config').all().map((r: any) => [r.key, r])
  );
  return [...ALL_FIELDS.values()].map((f) => {
    const row = rows.get(f.key);
    const fromAdmin = row ? decrypt(row.value) : null;
    const fromEnv = (process.env[f.key] || (f.key === 'GOOGLE_CLIENT_ID' ? process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID : '') || '').trim();
    const v = fromAdmin || fromEnv;
    return {
      key: f.key,
      source: fromAdmin ? 'admin' : fromEnv ? 'server' : 'unset',
      display: v ? (f.secret ? mask(v) : v) : '',
      updatedAt: fromAdmin ? row?.updated_at : undefined,
    };
  });
}

export function saveConfig(values: Record<string, unknown>, clear: string[], by: string) {
  ensureTable();
  const d = db();
  const changed: string[] = [];
  for (const [key, raw] of Object.entries(values)) {
    const f = ALL_FIELDS.get(key);
    if (!f) continue;
    const v = String(raw ?? '').trim();
    if (!v) continue; // empty = leave unchanged (use "clear" to remove)
    if (v.length > 2000) throw new Error(`${f.label} is too long.`);
    d.prepare(
      'INSERT INTO app_config(key,value,updated_at,updated_by) VALUES(?,?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at, updated_by=excluded.updated_by'
    ).run(key, encrypt(v), now(), by);
    changed.push(key);
  }
  for (const key of clear) {
    if (!ALL_FIELDS.has(key)) continue;
    d.prepare('DELETE FROM app_config WHERE key = ?').run(key);
    changed.push(key);
  }
  return changed;
}
