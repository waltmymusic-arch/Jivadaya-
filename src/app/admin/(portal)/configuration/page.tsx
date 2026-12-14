import { currentUser } from '@/server/auth';
import { ConfigurationManager } from '@/admin/ConfigurationManager';
import { PageHead } from '@/admin/ui';

export default async function Page() {
  const user = (await currentUser())!;
  if (user.role !== 'owner') return <PageHead title="No access" description="Only the owner can manage API keys." />;
  return <ConfigurationManager />;
}