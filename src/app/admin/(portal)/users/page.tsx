import { currentUser } from '@/server/auth';
import { can } from '@/admin/config';
import { UsersManager } from '@/admin/UsersManager';
import { PageHead } from '@/admin/ui';

export default async function Page() {
  const user = (await currentUser())!;
  if (!can(user.role, 'system', 'read')) return <PageHead title="No access" description="Your role does not include this section." />;
  return <UsersManager meId={user.id} isOwner={user.role === 'owner'} />;
}
