'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { ROLE_DESCRIPTIONS, ROLE_LABELS, type Role } from './config';
import { api, ApiError, fmtDateTime } from './api';
import { Badge, CloseButton, PageHead, useConfirm, useEscape, useToast } from './ui';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'active' | 'inactive';
  created_at: string;
  last_login: string | null;
}

const STATUS_DEFS = [
  { value: 'active', label: 'Active', tone: 'green' as const },
  { value: 'inactive', label: 'Inactive', tone: 'gray' as const },
];

export function UsersManager({ meId, isOwner }: { meId: string; isOwner: boolean }) {
  const { toast } = useToast();
  const confirm = useConfirm();
  const [users, setUsers] = useState<AdminUser[] | null>(null);
  const [form, setForm] = useState<{ user?: AdminUser } | null>(null);

  const load = useCallback(async () => {
    try {
      setUsers((await api<{ users: AdminUser[] }>('/users')).users);
    } catch (e: any) {
      toast(e.message, 'err');
      setUsers([]);
    }
  }, [toast]);
  useEffect(() => {
    load();
  }, [load]);

  const toggleStatus = async (u: AdminUser) => {
    const next = u.status === 'active' ? 'inactive' : 'active';
    if (next === 'inactive') {
      const ok = await confirm({ title: `Deactivate ${u.name}?`, message: 'They will be signed out and cannot sign in until you reactivate them.', confirmLabel: 'Deactivate', danger: true });
      if (!ok) return;
    }
    try {
      await api(`/users/${u.id}`, { method: 'PUT', body: { status: next } });
      toast(next === 'active' ? 'User reactivated' : 'User deactivated');
      load();
    } catch (e: any) {
      toast(e.message, 'err');
    }
  };

  const remove = async (u: AdminUser) => {
    const ok = await confirm({ title: `Remove ${u.name}?`, message: 'Their account is deleted permanently. Their past activity stays in the activity log.', confirmLabel: 'Remove user', danger: true });
    if (!ok) return;
    try {
      await api(`/users/${u.id}`, { method: 'DELETE' });
      toast('User removed');
      load();
    } catch (e: any) {
      toast(e.message, 'err');
    }
  };

  return (
    <>
      <PageHead title="Team & access" description="Who can sign in to this console and what they are allowed to change.">
        {isOwner && (
          <button className="adm-btn primary" onClick={() => setForm({})}>
            <Plus /> Add user
          </button>
        )}
      </PageHead>

      <div className="adm-card">
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last sign-in</th>
                <th style={{ width: 200 }} />
              </tr>
            </thead>
            <tbody>
              {users === null && (
                <tr>
                  <td colSpan={5}>
                    <div className="adm-skel" style={{ height: 18 }} />
                  </td>
                </tr>
              )}
              {users?.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="cell-title">
                      <span className="adm-avatar">{u.name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase()}</span>
                      <div>
                        <b>
                          {u.name}
                          {u.id === meId && <span className="adm-pill" style={{ marginLeft: 8 }}>You</span>}
                        </b>
                        <div className="adm-sub">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{ROLE_LABELS[u.role]}</td>
                  <td>
                    <Badge status={u.status} defs={STATUS_DEFS} />
                  </td>
                  <td style={{ color: 'var(--muted)' }}>{u.last_login ? fmtDateTime(u.last_login) : 'Never'}</td>
                  <td>
                    {isOwner && (
                      <div className="adm-row-actions">
                        <button className="adm-btn sm" onClick={() => setForm({ user: u })}>
                          Edit
                        </button>
                        {u.id !== meId && (
                          <>
                            <button className="adm-btn sm" onClick={() => toggleStatus(u)}>
                              {u.status === 'active' ? 'Deactivate' : 'Reactivate'}
                            </button>
                            <button className="adm-btn sm danger" onClick={() => remove(u)}>
                              Remove
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="adm-card" style={{ marginTop: 20 }}>
        <div className="adm-card-head">
          <div>
            <h3>What each role can do</h3>
            <p>Assigned when a user is added. Only the owner can change roles.</p>
          </div>
        </div>
        <ul className="adm-list">
          {(Object.keys(ROLE_LABELS) as Role[]).map((r) => (
            <li key={r}>
              <div className="main">
                <b>{ROLE_LABELS[r]}</b>
                <span>{ROLE_DESCRIPTIONS[r]}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {form && (
        <UserForm
          user={form.user}
          onClose={() => setForm(null)}
          onSaved={() => {
            setForm(null);
            load();
          }}
        />
      )}
    </>
  );
}

function UserForm({ user, onClose, onSaved }: { user?: AdminUser; onClose: () => void; onSaved: () => void }) {
  const { toast } = useToast();
  useEscape(onClose);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [role, setRole] = useState<Role>(user?.role || 'editor');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      if (user) {
        const body: Record<string, unknown> = { name, role };
        if (password) body.password = password;
        await api(`/users/${user.id}`, { method: 'PUT', body });
        toast('User updated');
      } else {
        await api('/users', { method: 'POST', body: { name, email, role, password } });
        toast('User added');
      }
      onSaved();
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Could not save.');
    } finally {
      setBusy(false);
    }
  };

  const roles = (Object.keys(ROLE_LABELS) as Role[]).filter((r) => r !== 'owner' || user?.role === 'owner');

  return (
    <>
      <div className="adm-overlay" onClick={onClose} />
      <form className="adm-modal" style={{ width: 'min(520px, calc(100vw - 32px))' }} onSubmit={submit} role="dialog" aria-modal="true" aria-label={user ? 'Edit user' : 'Add user'}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
          <h3>{user ? 'Edit user' : 'Add a user'}</h3>
          <CloseButton onClick={onClose} />
        </div>
        {err && <div className="adm-alert" role="alert" style={{ margin: '8px 0 4px' }}>{err}</div>}
        <div style={{ display: 'grid', gap: 14, marginTop: 14 }}>
          <div className="adm-field">
            <label htmlFor="u-name">Full name</label>
            <input id="u-name" className="adm-input" value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
          </div>
          <div className="adm-field">
            <label htmlFor="u-email">Email</label>
            <input id="u-email" className="adm-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required readOnly={!!user} />
            {user && <span className="adm-help">The email is the sign-in name and cannot be changed.</span>}
          </div>
          <div className="adm-field">
            <span className="adm-label">Role</span>
            <div className="adm-roles">
              {roles.map((r) => (
                <label key={r} className="adm-role">
                  <input type="radio" name="role" checked={role === r} onChange={() => setRole(r)} disabled={user?.role === 'owner'} />
                  <div>
                    <b>{ROLE_LABELS[r]}</b>
                    <span>{ROLE_DESCRIPTIONS[r]}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
          <div className="adm-field">
            <label htmlFor="u-pw">{user ? 'New password (leave empty to keep)' : 'Password'}</label>
            <input id="u-pw" className="adm-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required={!user} autoComplete="new-password" />
            <span className="adm-help">At least 10 characters with a letter and a number. Share it with them privately.</span>
          </div>
        </div>
        <div className="adm-modal-actions">
          <button type="button" className="adm-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="adm-btn primary" disabled={busy}>
            {busy ? 'Saving…' : user ? 'Save changes' : 'Add user'}
          </button>
        </div>
      </form>
    </>
  );
}

export function ChangePasswordModal({ userId, onClose }: { userId: string; onClose: () => void }) {
  const { toast } = useToast();
  useEscape(onClose);
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [again, setAgain] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (next !== again) return setErr('The new passwords do not match.');
    setBusy(true);
    setErr('');
    try {
      await api(`/users/${userId}`, { method: 'PUT', body: { password: next, currentPassword: current } });
      toast('Password changed');
      onClose();
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Could not change the password.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="adm-overlay" onClick={onClose} />
      <form className="adm-modal" onSubmit={submit} role="dialog" aria-modal="true" aria-label="Change password">
        <h3>Change password</h3>
        {err && <div className="adm-alert" role="alert" style={{ margin: '8px 0 4px' }}>{err}</div>}
        <div style={{ display: 'grid', gap: 14, marginTop: 14 }}>
          <div className="adm-field">
            <label htmlFor="cp-cur">Current password</label>
            <input id="cp-cur" className="adm-input" type="password" value={current} onChange={(e) => setCurrent(e.target.value)} required autoFocus autoComplete="current-password" />
          </div>
          <div className="adm-field">
            <label htmlFor="cp-new">New password</label>
            <input id="cp-new" className="adm-input" type="password" value={next} onChange={(e) => setNext(e.target.value)} required autoComplete="new-password" />
            <span className="adm-help">At least 10 characters with a letter and a number.</span>
          </div>
          <div className="adm-field">
            <label htmlFor="cp-again">Repeat new password</label>
            <input id="cp-again" className="adm-input" type="password" value={again} onChange={(e) => setAgain(e.target.value)} required autoComplete="new-password" />
          </div>
        </div>
        <div className="adm-modal-actions">
          <button type="button" className="adm-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="adm-btn primary" disabled={busy}>
            {busy ? 'Saving…' : 'Change password'}
          </button>
        </div>
      </form>
    </>
  );
}
