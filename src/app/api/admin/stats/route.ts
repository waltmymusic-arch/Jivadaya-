import { requireUser } from '@/server/auth';
import { handler, json } from '@/server/http';
import { dashboardStats } from '@/server/store';

export const GET = handler(async (req: Request) => {
  await requireUser(req);
  return json(dashboardStats());
});
