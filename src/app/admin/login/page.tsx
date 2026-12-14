import { redirect } from 'next/navigation';
import { currentUser, userCount } from '@/server/auth';
import { LoginForm } from '@/admin/LoginForm';

export const dynamic = 'force-dynamic';

export default async function LoginPage() {
  if (await currentUser()) redirect('/admin');
  return <LoginForm needsSetup={userCount() === 0} />;
}
