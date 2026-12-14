import { audit, clientIp, currentUser, destroySession } from '@/server/auth';
import { handler, json } from '@/server/http';

export const POST = handler(async (req: Request) => {
  const user = await currentUser();
  if (user) audit(user, 'logout', { ip: clientIp(req) });
  await destroySession();
  return json({ ok: true });
});
