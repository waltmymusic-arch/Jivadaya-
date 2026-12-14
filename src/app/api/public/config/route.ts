import { handler, json } from '@/server/http';
import { getConfig } from '@/server/appconfig';

/** Public (non-secret) settings the browser needs. Only values that are safe for everyone to see. */
export const GET = handler(async () => json({ googleClientId: getConfig('GOOGLE_CLIENT_ID') }));