import type { Metadata } from 'next';
import '../../admin/admin.css';

export const metadata: Metadata = {
  title: 'Jivadaya Admin',
  description: 'Jivadaya website admin console',
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="adm">{children}</div>;
}
