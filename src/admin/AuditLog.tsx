'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { api, fmtDateTime } from './api';
import { PageHead, useToast } from './ui';

interface Row {
  id: number;
  user_name: string | null;
  action: string;
  collection: string | null;
  summary: string | null;
  ip: string | null;
  created_at: string;
}

const TONE: Record<string, string> = {
  login_failed: 'red',
  delete: 'red',
  bulk_delete: 'red',
  user_delete: 'red',
  create: 'green',
  user_create: 'green',
  upload: 'green',
  import: 'blue',
  settings: 'purple',
  login: 'gray',
  logout: 'gray',
};

export function AuditLog() {
  const { toast } = useToast();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [dq, setDq] = useState('');
  const pageSize = 40;

  useEffect(() => {
    const t = setTimeout(() => {
      setDq(q);
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [q]);

  const load = useCallback(async () => {
    try {
      const d = await api<{ rows: Row[]; total: number }>(`/audit?page=${page}&q=${encodeURIComponent(dq)}`);
      setRows(d.rows);
      setTotal(d.total);
    } catch (e: any) {
      toast(e.message, 'err');
      setRows([]);
    }
  }, [page, dq, toast]);
  useEffect(() => {
    load();
  }, [load]);

  const pages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <>
      <PageHead title="Activity log" description="Every sign-in and change made in this console, newest first." />
      <div className="adm-card">
        <div className="adm-toolbar">
          <div className="adm-search">
            <Search />
            <input className="adm-input" placeholder="Search by person, action or item" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search activity" />
          </div>
        </div>
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Who</th>
                <th>Action</th>
                <th>Area</th>
                <th>Details</th>
                <th>IP</th>
              </tr>
            </thead>
            <tbody>
              {rows === null && (
                <tr>
                  <td colSpan={6}>
                    <div className="adm-skel" style={{ height: 18 }} />
                  </td>
                </tr>
              )}
              {rows?.map((r) => (
                <tr key={r.id}>
                  <td style={{ whiteSpace: 'nowrap', color: 'var(--muted)' }}>{fmtDateTime(r.created_at)}</td>
                  <td>{r.user_name || '—'}</td>
                  <td>
                    <span className={`adm-badge ${TONE[r.action] || 'gray'}`}>{r.action.replace(/_/g, ' ')}</span>
                  </td>
                  <td>{r.collection || '—'}</td>
                  <td style={{ maxWidth: 380 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={r.summary || ''}>
                      {r.summary || '—'}
                    </div>
                  </td>
                  <td style={{ color: 'var(--muted)' }}>{r.ip || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows && rows.length === 0 && (
          <div className="adm-empty">
            <h3>No activity found</h3>
            <p>Try a different search.</p>
          </div>
        )}
        {rows && total > 0 && (
          <div className="adm-pager">
            <span>{total} entries</span>
            <div>
              <button className="adm-btn sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                <ChevronLeft /> Previous
              </button>
              <span style={{ padding: '0 6px' }}>
                Page {page} of {pages}
              </span>
              <button className="adm-btn sm" disabled={page >= pages} onClick={() => setPage((p) => p + 1)}>
                Next <ChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
