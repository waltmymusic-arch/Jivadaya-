import { notFound } from 'next/navigation';
import { currentUser } from '@/server/auth';
import { COLLECTION_MAP, can } from '@/admin/config';
import { CollectionManager } from '@/admin/CollectionManager';
import { PageHead } from '@/admin/ui';

export default async function CollectionPage({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const cfg = COLLECTION_MAP[collection];
  if (!cfg) notFound();
  const user = (await currentUser())!;
  if (!can(user.role, cfg.perm, 'read')) {
    return <PageHead title="No access" description="Your role does not include this section. Ask the owner if you need it." />;
  }
  return <CollectionManager key={collection} collection={collection} role={user.role} />;
}
