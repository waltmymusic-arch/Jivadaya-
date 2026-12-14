import { handler, json } from '@/server/http';
import { endCustomerSession } from '@/server/customers';

export const POST = handler(async () => {
  await endCustomerSession();
  return json({ ok: true });
});