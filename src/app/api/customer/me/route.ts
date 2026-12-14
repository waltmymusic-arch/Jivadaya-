import { handler, json } from '@/server/http';
import { currentCustomer } from '@/server/customers';

export const GET = handler(async () => json({ customer: await currentCustomer() }));