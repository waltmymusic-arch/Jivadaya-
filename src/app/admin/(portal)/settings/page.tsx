import { currentUser } from '@/server/auth';
import { can } from '@/admin/config';
import { SettingsForm } from '@/admin/SettingsForm';
import { PageHead } from '@/admin/ui';

export default async function Page() {
  const user = (await currentUser())!;
  if (!can(user.role, 'system', 'read')) return <PageHead title="No access" description="Your role does not include settings." />;
  return <SettingsForm role={user.role} />;
}
