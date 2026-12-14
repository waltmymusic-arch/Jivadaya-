import { redirect } from 'next/navigation';
import { currentUser } from '@/server/auth';
import { db } from '@/server/db';
import { Shell } from '@/admin/Shell';

export const dynamic = 'force-dynamic';

function badges(): Record<string, number> {
  const n = (col: string, status: string) =>
    db().prepare('SELECT COUNT(*) AS n FROM records WHERE collection = ? AND status = ?').get(col, status).n as number;
  return { submissions: n('submissions', 'new'), orders: n('orders', 'pending'), bookings: n('bookings', 'new'), reviews: n('reviews', 'pending') };
}

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) redirect('/admin/login');
  return (
    <Shell user={user} badges={badges()}>
      {children}
    </Shell>
  );
}
