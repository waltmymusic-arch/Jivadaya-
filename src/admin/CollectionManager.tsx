'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Copy, Download, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { COLLECTION_MAP, type CollectionConfig, type Field, type Role, can } from './config';
import { api, ApiError, fmtDate, fmtDateTime } from './api';
import { Badge, CloseButton, Icon, PageHead, useConfirm, useEscape, useToast } from './ui';
import { FieldInput } from './FieldInput';

type Rec = Record<string, any> & { id: string; status: string | null; updated_at: string; created_at: string };

const PAGE_SIZE = 25;

function initialDraft(cfg: CollectionConfig, rec?: Rec): Record<string, any> {
  const d: Record<string, any> = {};
  for (const f of cfg.fields) {
    const v = rec ? rec[f.key] : f.default;
    d[f.key] = v === undefined || v === null ? (f.type === 'boolean' ? false : f.type === 'tags' || f.type === 'checks' || f.type === 'lines' || f.type === 'rows' ? [] : '') : v;
  }
  d.status = rec ? rec.status : cfg.defaultStatus ?? null;
  return d;
}

function formatCell(f: Field | undefined, key: string, v: any) {
  if (v === undefined || v === null || v === '') return <span style={{ color: 'var(--muted)' }}>—</span>;
  if (f?.type === 'boolean') return v ? 'Yes' : 'No';
  if (Array.isArray(v)) return `${v.length}`;
  if (f?.type === 'number') {
    const n = Number(v);
    if (key === 'price') return <span className="adm-mono">${n.toFixed(2)}</span>;
    if (['total', 'amount', 'shipping', 'discount'].includes(key)) return <span className="adm-mono">{n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>;
    return <span className="adm-mono">{n.toLocaleString('en-IN')}</span>;
  }
  if (f?.type === 'select') return <span className="adm-pill">{String(v)}</span>;
  return <span style={{ display: 'block', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{String(v)}</span>;
}

export function CollectionManager({ collection, role }: { collection: string; role: Role }) {
  const cfg = COLLECTION_MAP[collection];
  const { toast } = useToast();
  const confirm = useConfirm();
  const canWrite = can(role, cfg.perm, 'write');

  const [rows, setRows] = useState<Rec[] | null>(null);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [debouncedQ, setDebouncedQ] = useState('');
  const [status, setStatus] = useState('all');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [editing, setEditing] = useState<{ rec?: Rec } | null>(null);

  const filterField = cfg.filterField ? cfg.fields.find((f) => f.key === cfg.filterField) : undefined;

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQ(q);
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [q]);

  const load = useCallback(async () => {
    try {
      const params = new URLSearchParams({ page: String(page), pageSize: String(PAGE_SIZE) });
      if (debouncedQ) params.set('q', debouncedQ);
      if (status !== 'all') params.set('status', status);
      if (filter !== 'all') params.set('filter', filter);
      const data = await api<{ rows: Rec[]; total: number; counts: Record<string, number> }>(`/${collection}?${params}`);
      setRows(data.rows);
      setTotal(data.total);
      setCounts(data.counts);
      setSelected(new Set());
    } catch (e: any) {
      toast(e.message, 'err');
      setRows([]);
    }
  }, [collection, page, debouncedQ, status, filter, toast]);

  useEffect(() => {
    load();
  }, [load]);

  const allCount = useMemo(() => Object.values(counts).reduce((a, b) => a + b, 0), [counts]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const manualOrder = !!cfg.sortable && !debouncedQ && status === 'all' && filter === 'all';

  const toggle = (id: string) =>
    setSelected((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  const allOnPage = !!rows?.length && rows.every((r) => selected.has(r.id));

  const removeOne = async (r: Rec) => {
    const ok = await confirm({
      title: `Delete this ${cfg.singular}?`,
      message: `"${r[cfg.titleField] || r.id}" will be permanently removed. This cannot be undone.`,
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    try {
      await api(`/${collection}/${r.id}`, { method: 'DELETE' });
      toast(`${cfg.singular[0].toUpperCase() + cfg.singular.slice(1)} deleted`);
      load();
    } catch (e: any) {
      toast(e.message, 'err');
    }
  };

  const bulk = async (action: 'delete' | 'status', value?: string) => {
    const ids = Array.from(selected);
    if (action === 'delete') {
      const ok = await confirm({
        title: `Delete ${ids.length} ${ids.length === 1 ? cfg.singular : cfg.label.toLowerCase()}?`,
        message: 'They will be permanently removed. This cannot be undone.',
        confirmLabel: `Delete ${ids.length}`,
        danger: true,
      });
      if (!ok) return;
    }
    try {
      await api(`/${collection}/actions`, { method: 'POST', body: { action, ids, status: value } });
      toast(action === 'delete' ? `${ids.length} deleted` : `${ids.length} updated`);
      load();
    } catch (e: any) {
      toast(e.message, 'err');
    }
  };

  const duplicate = async (r: Rec) => {
    try {
      await api(`/${collection}/actions`, { method: 'POST', body: { action: 'duplicate', ids: [r.id] } });
      toast('Copy created (saved as draft where possible)');
      load();
    } catch (e: any) {
      toast(e.message, 'err');
    }
  };

  const move = async (idx: number, dir: -1 | 1) => {
    if (!rows) return;
    const j = idx + dir;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[idx], next[j]] = [next[j], next[idx]];
    setRows(next);
    try {
      // positions are page-relative: reorder the whole list by sending ids in order
      const all = await api<{ rows: Rec[] }>(`/${collection}?page=1&pageSize=100`);
      const ids = all.rows.map((r) => r.id);
      const a = ids.indexOf(rows[idx].id);
      const b = ids.indexOf(rows[j].id);
      [ids[a], ids[b]] = [ids[b], ids[a]];
      await api(`/${collection}/actions`, { method: 'POST', body: { action: 'reorder', ids } });
    } catch (e: any) {
      toast(e.message, 'err');
      load();
    }
  };

  const columnFields = cfg.columns.map((k) => cfg.fields.find((f) => f.key === k)).filter(Boolean) as Field[];
  const titleOf = (r: Rec) => String(r[cfg.titleField] || r.id);

  return (
    <>
      <PageHead title={cfg.label} description={cfg.description}>
        <a className="adm-btn" href={`/api/admin/${collection}/export`}>
          <Download /> Export CSV
        </a>
        {canWrite && cfg.canCreate !== false && (
          <button className="adm-btn primary" onClick={() => setEditing({})}>
            <Plus /> New {cfg.singular}
          </button>
        )}
      </PageHead>

      <div className="adm-card">
        <div className="adm-toolbar">
          <div className="adm-search">
            <Search />
            <input className="adm-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${cfg.label.toLowerCase()}`} aria-label={`Search ${cfg.label}`} />
          </div>
          {cfg.statuses && (
            <div className="adm-tabs" role="tablist" aria-label="Filter by status">
              <button className={status === 'all' ? 'on' : ''} onClick={() => { setStatus('all'); setPage(1); }}>
                All <em>{allCount}</em>
              </button>
              {cfg.statuses.map((s) => (
                <button key={s.value} className={status === s.value ? 'on' : ''} onClick={() => { setStatus(s.value); setPage(1); }}>
                  {s.label} <em>{counts[s.value] || 0}</em>
                </button>
              ))}
            </div>
          )}
          {filterField?.options && (
            <select className="adm-select" style={{ width: 'auto', minHeight: 38 }} value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }} aria-label={`Filter by ${filterField.label}`}>
              <option value="all">All {filterField.label.toLowerCase()}s</option>
              {filterField.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          )}
        </div>

        {selected.size > 0 && canWrite && (
          <div className="adm-bulk">
            <span>{selected.size} selected</span>
            {cfg.statuses?.map((s) => (
              <button key={s.value} className="adm-btn sm" onClick={() => bulk('status', s.value)}>
                Mark {s.label.toLowerCase()}
              </button>
            ))}
            <button className="adm-btn sm danger" onClick={() => bulk('delete')}>
              <Trash2 /> Delete
            </button>
            <button className="adm-btn sm" style={{ marginLeft: 'auto' }} onClick={() => setSelected(new Set())}>
              Clear
            </button>
          </div>
        )}

        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th style={{ width: 44 }}>
                  {canWrite && (
                    <input
                      type="checkbox"
                      className="adm-check"
                      aria-label="Select all on this page"
                      checked={allOnPage}
                      onChange={() => setSelected(allOnPage ? new Set() : new Set(rows!.map((r) => r.id)))}
                    />
                  )}
                </th>
                <th>{cfg.singular[0].toUpperCase() + cfg.singular.slice(1)}</th>
                {columnFields.map((f) => (
                  <th key={f.key}>{f.label.replace(/ \(.*\)/, '')}</th>
                ))}
                {cfg.statuses && <th>Status</th>}
                <th>Updated</th>
                <th style={{ width: 140 }} />
              </tr>
            </thead>
            <tbody>
              {rows === null &&
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={5 + columnFields.length}>
                      <div className="adm-skel" style={{ height: 18 }} />
                    </td>
                  </tr>
                ))}
              {rows?.map((r, idx) => (
                <tr key={r.id} className={selected.has(r.id) ? 'sel' : ''}>
                  <td>
                    {canWrite && <input type="checkbox" className="adm-check" aria-label={`Select ${titleOf(r)}`} checked={selected.has(r.id)} onChange={() => toggle(r.id)} />}
                  </td>
                  <td>
                    <div className="cell-title">
                      {cfg.imageField !== undefined && (
                        <div className="adm-thumb" style={r[cfg.imageField] ? { backgroundImage: `url(${r[cfg.imageField]})` } : undefined}>
                          {!r[cfg.imageField] && titleOf(r).charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div style={{ minWidth: 0 }}>
                        <button className="adm-title-btn" onClick={() => setEditing({ rec: r })}>
                          {titleOf(r)}
                        </button>
                        {cfg.subtitleField && r[cfg.subtitleField] && <div className="adm-sub">{String(r[cfg.subtitleField])}</div>}
                      </div>
                    </div>
                  </td>
                  {columnFields.map((f) => (
                    <td key={f.key}>{formatCell(f, f.key, r[f.key])}</td>
                  ))}
                  {cfg.statuses && (
                    <td>
                      <Badge status={r.status} defs={cfg.statuses} />
                    </td>
                  )}
                  <td style={{ color: 'var(--muted)', whiteSpace: 'nowrap' }}>{fmtDateTime(r.updated_at)}</td>
                  <td>
                    <div className="adm-row-actions">
                      {manualOrder && canWrite && (
                        <>
                          <button className="adm-icon-btn" aria-label="Move up" disabled={idx === 0 && page === 1} onClick={() => move(idx, -1)}>
                            <ArrowUp />
                          </button>
                          <button className="adm-icon-btn" aria-label="Move down" disabled={idx === rows.length - 1 && page === pages} onClick={() => move(idx, 1)}>
                            <ArrowDown />
                          </button>
                        </>
                      )}
                      <button className="adm-icon-btn" aria-label={canWrite ? 'Edit' : 'View'} title={canWrite ? 'Edit' : 'View'} onClick={() => setEditing({ rec: r })}>
                        <Pencil />
                      </button>
                      {canWrite && cfg.canCreate !== false && (
                        <button className="adm-icon-btn" aria-label="Duplicate" title="Duplicate" onClick={() => duplicate(r)}>
                          <Copy />
                        </button>
                      )}
                      {canWrite && (
                        <button className="adm-icon-btn danger" aria-label="Delete" title="Delete" onClick={() => removeOne(r)}>
                          <Trash2 />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {rows && rows.length === 0 && (
          <div className="adm-empty">
            <div className="ico">
              <Icon name={cfg.icon} />
            </div>
            <h3>{debouncedQ || status !== 'all' || filter !== 'all' ? 'Nothing matches' : `No ${cfg.label.toLowerCase()} yet`}</h3>
            <p>
              {debouncedQ || status !== 'all' || filter !== 'all'
                ? 'Try a different search or clear the filters.'
                : cfg.canCreate === false
                  ? 'Entries appear here as soon as someone submits the matching form on the website.'
                  : cfg.seedable
                    ? `Add your first ${cfg.singular}, or import the current website content from the Dashboard.`
                    : `Add your first ${cfg.singular} to get started.`}
            </p>
            {canWrite && cfg.canCreate !== false && !debouncedQ && status === 'all' && filter === 'all' && (
              <button className="adm-btn primary" onClick={() => setEditing({})}>
                <Plus /> New {cfg.singular}
              </button>
            )}
          </div>
        )}

        {rows && total > 0 && (
          <div className="adm-pager">
            <span>
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, total)} of {total}
            </span>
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

      {editing && (
        <RecordDrawer
          cfg={cfg}
          rec={editing.rec}
          canWrite={canWrite}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            load();
          }}
        />
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */

function RecordDrawer({ cfg, rec, canWrite, onClose, onSaved }: { cfg: CollectionConfig; rec?: Rec; canWrite: boolean; onClose: () => void; onSaved: () => void }) {
  const { toast } = useToast();
  const confirm = useConfirm();
  const initial = useMemo(() => initialDraft(cfg, rec), [cfg, rec]);
  const [draft, setDraft] = useState<Record<string, any>>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);
  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(initial), [draft, initial]);

  const requestClose = useCallback(async () => {
    if (dirty && canWrite) {
      const ok = await confirm({ title: 'Discard your changes?', message: 'You have unsaved changes that will be lost.', confirmLabel: 'Discard', danger: true });
      if (!ok) return;
    }
    onClose();
  }, [dirty, canWrite, confirm, onClose]);

  useEscape(() => {
    requestClose();
  });

  const set = (key: string, v: any) => {
    setDraft((d) => ({ ...d, [key]: v }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  const save = useCallback(async () => {
    if (!canWrite || saving) return;
    const errs: Record<string, string> = {};
    for (const f of cfg.fields) {
      const v = draft[f.key];
      const empty = v === '' || v === null || v === undefined || (Array.isArray(v) && v.filter((x) => String(x).trim()).length === 0);
      if (f.required && !f.readOnly && empty) errs[f.key] = `${f.label} is required.`;
    }
    setErrors(errs);
    setServerError('');
    if (Object.keys(errs).length) {
      setServerError('Please fill in the highlighted fields.');
      return;
    }
    setSaving(true);
    try {
      if (rec) await api(`/${cfg.key}/${rec.id}`, { method: 'PUT', body: draft });
      else await api(`/${cfg.key}`, { method: 'POST', body: draft });
      toast(rec ? 'Changes saved' : `${cfg.singular[0].toUpperCase() + cfg.singular.slice(1)} created`);
      onSaved();
    } catch (e) {
      setServerError(e instanceof ApiError ? e.message : 'Could not save. Please try again.');
    } finally {
      setSaving(false);
    }
  }, [canWrite, saving, cfg, draft, rec, toast, onSaved]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        save();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [save]);

  // group fields into sections
  const sections = useMemo(() => {
    const out: { title: string; fields: Field[] }[] = [];
    for (const f of cfg.fields) {
      if (f.section || !out.length) out.push({ title: f.section || 'Details', fields: [] });
      out[out.length - 1].fields.push(f);
    }
    return out;
  }, [cfg]);

  const wide = (f: Field) => !f.half || f.type === 'textarea' || f.type === 'lines' || f.type === 'rows' || f.type === 'image' || f.type === 'tags' || f.type === 'checks';

  return (
    <>
      <div className="adm-overlay" onClick={requestClose} />
      <aside className="adm-drawer" role="dialog" aria-modal="true" aria-label={rec ? `Edit ${cfg.singular}` : `New ${cfg.singular}`}>
        <div className="adm-drawer-head">
          <div>
            <h2>{rec ? (canWrite ? `Edit ${cfg.singular}` : `View ${cfg.singular}`) : `New ${cfg.singular}`}</h2>
            <p>
              {rec ? `Last updated ${fmtDateTime(rec.updated_at)}` : 'Fill in the details below.'}
              {rec && rec.created_at && ` · Created ${fmtDate(rec.created_at)}`}
            </p>
          </div>
          <CloseButton onClick={requestClose} />
        </div>

        <div className="adm-drawer-body">
          {serverError && (
            <div className="adm-alert" role="alert" style={{ marginTop: 16 }}>
              {serverError}
            </div>
          )}

          {cfg.statuses && (
            <div className="adm-section">
              <h4>{cfg.key === 'submissions' || cfg.key === 'orders' || cfg.key === 'reviews' ? 'Progress' : 'Visibility'}</h4>
              <div className="adm-field" style={{ maxWidth: 280 }}>
                <label htmlFor="f-status">Status</label>
                <select id="f-status" className="adm-select" value={draft.status ?? ''} disabled={!canWrite} onChange={(e) => set('status', e.target.value)}>
                  {cfg.statuses.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {sections.map((sec) => (
            <div className="adm-section" key={sec.title}>
              <h4>{sec.title}</h4>
              <div className="adm-grid">
                {sec.fields.map((f) => (
                  <div key={f.key} className={wide(f) ? 'full' : ''}>
                    <FieldInput field={f} value={draft[f.key]} onChange={(v) => set(f.key, v)} error={errors[f.key]} canWrite={canWrite} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="adm-drawer-foot">
          {canWrite && <span className="grow">{dirty ? 'Unsaved changes' : 'Ctrl + S to save'}</span>}
          <button className="adm-btn" onClick={requestClose}>
            {canWrite ? 'Cancel' : 'Close'}
          </button>
          {canWrite && (
            <button className="adm-btn primary" onClick={save} disabled={saving || (!!rec && !dirty)}>
              {saving ? 'Saving…' : rec ? 'Save changes' : `Create ${cfg.singular}`}
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
