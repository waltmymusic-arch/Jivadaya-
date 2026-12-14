'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, CalendarDays, Download, Inbox, Newspaper, Plus, ShoppingBag, Users } from 'lucide-react';
import { COLLECTION_MAP, can, type Role } from './config';
import { api, fmtDateTime, timeAgo } from './api';
import { Badge, PageHead, useConfirm, useToast } from './ui';

interface Stats {
  counts: Record<string, number>;
  revenue: number;
  days: { date: string; count: number }[];
  recentSubmissions: any[];
  recentOrders: any[];
  recentActivity: { id: number; user_name: string | null; action: string; collection: string | null; summary: string | null; created_at: string }[];
  media: number;
}

const ACTION_TEXT: Record<string, string> = {
  login: 'signed in',
  logout: 'signed out',
  login_failed: 'failed sign-in',
  create: 'created',
  update: 'updated',
  delete: 'deleted',
  bulk_delete: 'bulk deleted',
  bulk_status: 'changed status of',
  reorder: 'reordered',
  upload: 'uploaded',
  settings: 'saved settings',
  import: 'imported',
  export: 'exported',
  setup: 'set up the console',
  user_create: 'added user',
  user_update: 'updated user',
  user_delete: 'removed user',
};

export function Dashboard({ role, name }: { role: Role; name: string }) {
  const { toast } = useToast();
  const confirm = useConfirm();
  const [stats, setStats] = useState<Stats | null>(null);
  const [importing, setImporting] = useState(false);

  const load = useCallback(async () => {
    try {
      setStats(await api<Stats>('/stats'));
    } catch (e: any) {
      toast(e.message, 'err');
    }
  }, [toast]);
  useEffect(() => {
    load();
  }, [load]);

  const runImport = async () => {
    const ok = await confirm({
      title: 'Import the current website content?',
      message: 'This copies the books, events, articles, team, testimonials and services that are built into the website into this console. Anything already here is kept and never overwritten.',
      confirmLabel: 'Import content',
    });
    if (!ok) return;
    setImporting(true);
    try {
      const res = await api<{ result: Record<string, { added: number }> }>('/seed', { method: 'POST' });
      const added = Object.values(res.result).reduce((n, r) => n + r.added, 0);
      toast(added ? `Imported ${added} records` : 'Everything was already imported');
      load();
    } catch (e: any) {
      toast(e.message, 'err');
    } finally {
      setImporting(false);
    }
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const max = stats ? Math.max(1, ...stats.days.map((d) => d.count)) : 1;
  const empty = stats && stats.counts.books + stats.counts.team + stats.counts.events + stats.counts.news === 0;
  const canImport = role === 'owner' || role === 'admin';

  const tile = (href: string, label: string, value: string | number | undefined, note: string, Icon: any, tone = '') => (
    <Link className="adm-stat" href={href}>
      <div className={`ico ${tone}`}>
        <Icon size={20} />
      </div>
      <div>
        <small>{label}</small>
        <b>{value ?? '—'}</b>
        <span>{note}</span>
      </div>
    </Link>
  );

  const c = stats?.counts;

  return (
    <>
      <PageHead title={`${greeting}, ${name.split(' ')[0]}`} description="Here is what is happening on the Jivadaya website." />

      {empty && canImport && (
        <div className="adm-callout">
          <div>
            <b>Start with the content you already have</b>
            <span>Import the books, events, articles, team and testimonials that are currently on the website, then edit them from here.</span>
          </div>
          <button className="adm-btn accent" onClick={runImport} disabled={importing}>
            <Download /> {importing ? 'Importing…' : 'Import current content'}
          </button>
        </div>
      )}

      <div className="adm-stats">
        {can(role, 'community', 'read') && tile('/admin/submissions', 'New messages', c?.newMessages, `${c?.messages ?? 0} in total`, Inbox)}
        {can(role, 'store', 'read') && tile('/admin/orders', 'Pending orders', c?.pendingOrders, `${c?.orders ?? 0} in total`, ShoppingBag, 'blue')}
        {tile('/admin/books', 'Books', c?.books, `${c?.drafts ?? 0} drafts across content`, BookOpen, 'green')}
        {can(role, 'community', 'read') && tile('/admin/subscribers', 'Subscribers', c?.subscribers, `${c?.pendingReviews ?? 0} reviews waiting`, Users, 'purple')}
      </div>

      <div className="adm-dash-grid">
        <div className="adm-card">
          <div className="adm-card-head">
            <div>
              <h3>Messages received</h3>
              <p>Last 14 days of website form submissions</p>
            </div>
            <span className="adm-pill">{stats ? stats.days.reduce((n, d) => n + d.count, 0) : 0} total</span>
          </div>
          <div className="adm-card-body">
            {stats ? (
              <div className="adm-bars" role="img" aria-label="Messages per day for the last 14 days">
                {stats.days.map((d) => (
                  <div className="adm-bar" key={d.date} title={`${d.count} on ${d.date}`}>
                    <i style={{ height: `${(d.count / max) * 100}%`, opacity: d.count ? 1 : 0.15 }} />
                    <small>{Number(d.date.slice(8, 10))}</small>
                  </div>
                ))}
              </div>
            ) : (
              <div className="adm-skel" style={{ height: 150 }} />
            )}
          </div>
        </div>

        <div className="adm-card">
          <div className="adm-card-head">
            <div>
              <h3>Quick actions</h3>
              <p>Jump straight to common jobs</p>
            </div>
          </div>
          <div className="adm-quick">
            {can(role, 'content', 'write') && (
              <>
                <Link href="/admin/news"><Newspaper /> Write an article</Link>
                <Link href="/admin/events"><CalendarDays /> Add an event</Link>
                <Link href="/admin/books"><Plus /> Add a book</Link>
                <Link href="/admin/team"><Users /> Add team member</Link>
              </>
            )}
            <Link href="/admin/media"><Download style={{ transform: 'rotate(180deg)' }} /> Upload media</Link>
            {can(role, 'community', 'read') && <Link href="/admin/submissions"><Inbox /> Open inbox</Link>}
          </div>
        </div>
      </div>

      <div className="adm-dash-grid">
        <div className="adm-card">
          <div className="adm-card-head">
            <h3>Latest messages</h3>
            {can(role, 'community', 'read') && (
              <Link className="adm-btn sm" href="/admin/submissions">
                View all
              </Link>
            )}
          </div>
          {!stats ? (
            <div className="adm-card-body"><div className="adm-skel" /></div>
          ) : stats.recentSubmissions.length === 0 ? (
            <div className="adm-empty" style={{ padding: '34px 20px' }}>
              <p style={{ margin: 0 }}>No messages yet. Form submissions from the website will show up here.</p>
            </div>
          ) : (
            <ul className="adm-list">
              {stats.recentSubmissions.map((m) => (
                <li key={m.id}>
                  <div className="main">
                    <b>{m.name || m.email || 'Anonymous'}</b>
                    <span>
                      {m.type}{m.subject ? ` · ${m.subject}` : ''}
                    </span>
                  </div>
                  <Badge status={m.status} defs={COLLECTION_MAP.submissions.statuses} />
                  <span className="adm-help" style={{ whiteSpace: 'nowrap' }}>{timeAgo(m.created_at)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="adm-card">
          <div className="adm-card-head">
            <h3>Recent activity</h3>
            {can(role, 'system', 'read') && (
              <Link className="adm-btn sm" href="/admin/audit">
                Full log
              </Link>
            )}
          </div>
          {!stats ? (
            <div className="adm-card-body"><div className="adm-skel" /></div>
          ) : stats.recentActivity.length === 0 ? (
            <div className="adm-empty" style={{ padding: '34px 20px' }}>
              <p style={{ margin: 0 }}>Nothing yet.</p>
            </div>
          ) : (
            <ul className="adm-list">
              {stats.recentActivity.map((a) => (
                <li key={a.id}>
                  <div className="main">
                    <b>
                      {a.user_name || 'Someone'} {ACTION_TEXT[a.action] || a.action}
                    </b>
                    <span>{a.summary || a.collection || ''}</span>
                  </div>
                  <span className="adm-help" style={{ whiteSpace: 'nowrap' }} title={fmtDateTime(a.created_at)}>{timeAgo(a.created_at)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
