import { currentUser } from '@/server/auth';
import { can } from '@/admin/config';
import { MediaPage } from '@/admin/MediaPage';

export default async function Page() {
  const user = (await currentUser())!;
  return <MediaPage canWrite={can(user.role, 'content', 'write')} />;
}
