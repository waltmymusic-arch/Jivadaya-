'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ExternalLink, KeyRound, LogOut, Menu } from 'lucide-react';
import { COLLECTIONS, ROLE_LABELS, can, type Role } from './config';
import { api } from './api';
import { Icon, Providers } from './ui';
import { ChangePasswordModal } from './UsersManager';

interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

export function Shell({ user, badges, children }: { user: User; badges: Record<string, number>; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [pw, setPw] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!menu) return;
    const close = (e: MouseEvent) => !menuRef.current?.contains(e.target as Node) && setMenu(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [menu]);

  const groups = Array.from(new Set(COLLECTIONS.map((c) => c.group))).map((g) => ({
    group: g,
    items: COLLECTIONS.filter((c) => c.group === g && can(user.role, c.perm, 'read')),
  }));

  const link = (href: string, label: string, icon: string, count?: number) => {
    const on = href === '/admin' ? pathname === '/admin' : pathname === href || pathname.startsWith(href + '/');
    return (
      <Link key={href} href={href} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined}>
        <Icon name={icon} />
        <span>{label}</span>
        {count ? <span className="count">{count > 99 ? '99+' : count}</span> : null}
      </Link>
    );
  };

  const current =
    pathname === '/admin'
      ? 'Dashboard'
      : COLLECTIONS.find((c) => pathname === `/admin/${c.key}`)?.label ||
        { '/admin/media': 'Media library', '/admin/settings': 'Settings', '/admin/users': 'Team & access', '/admin/audit': 'Activity log', '/admin/configuration': 'Configuration' }[pathname] ||
        'Admin';

  const signOut = async () => {
    try {
      await api('/auth/logout', { method: 'POST' });
    } finally {
      router.replace('/admin/login');
      router.refresh();
    }
  };

  return (
    <Providers>
      <div className="adm-shell">
        <aside className={`adm-side ${open ? 'open' : ''}`} aria-label="Admin navigation">
          <div className="adm-brand">
            <div className="adm-logo">J</div>
            <div>
              <b>Jivadaya</b>
              <span>Admin console</span>
            </div>
          </div>
          <nav className="adm-nav">
            {link('/admin', 'Dashboard', 'LayoutDashboard')}
            {groups.map(
              (g) =>
                g.items.length > 0 && (
                  <React.Fragment key={g.group}>
                    <div className="adm-nav-group">{g.group}</div>
                    {g.items.map((c) => link(`/admin/${c.key}`, c.label, c.icon, badges[c.key]))}
                  </React.Fragment>
                )
            )}
            <div className="adm-nav-group">System</div>
            {link('/admin/media', 'Media library', 'Image')}
            {can(user.role, 'system', 'read') && link('/admin/settings', 'Settings', 'Settings')}
            {can(user.role, 'system', 'read') && link('/admin/users', 'Team & access', 'Shield')}
            {can(user.role, 'system', 'read') && link('/admin/audit', 'Activity log', 'ScrollText')}
            {user.role === 'owner' && link('/admin/configuration', 'Configuration', 'KeyRound')}
          </nav>
          <div className="adm-side-foot">
            <a href="/" target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} /> View website
            </a>
          </div>
        </aside>
        <div className={`adm-scrim ${open ? 'show' : ''}`} onClick={() => setOpen(false)} />

        <div className="adm-main">
          <header className="adm-top">
            <button className="adm-icon-btn adm-burger" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu />
            </button>
            <div className="adm-crumb">
              Admin / <b>{current}</b>
            </div>
            <div className="adm-top-right">
              <div className="adm-me" ref={menuRef}>
                <button className="adm-me-btn" onClick={() => setMenu((m) => !m)} aria-haspopup="menu" aria-expanded={menu}>
                  <span className="adm-avatar">{initials(user.name)}</span>
                  <span>{user.name.split(' ')[0]}</span>
                </button>
                {menu && (
                  <div className="adm-menu" role="menu">
                    <div className="who">
                      <b>{user.name}</b>
                      <span>
                        {user.email} · {ROLE_LABELS[user.role]}
                      </span>
                    </div>
                    <button
                      role="menuitem"
                      onClick={() => {
                        setMenu(false);
                        setPw(true);
                      }}
                    >
                      <KeyRound size={15} /> Change password
                    </button>
                    <button role="menuitem" onClick={signOut}>
                      <LogOut size={15} /> Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>
          <main className="adm-content">{children}</main>
        </div>
      </div>
      {pw && <ChangePasswordModal userId={user.id} onClose={() => setPw(false)} />}
    </Providers>
  );
}
