import { currentUser } from '@/server/auth';
import { Dashboard } from '@/admin/Dashboard';

export default async function DashboardPage() {
  const user = (await currentUser())!;
  return <Dashboard role={user.role} name={user.name} />;
}
