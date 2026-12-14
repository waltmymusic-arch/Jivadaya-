'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { api, ApiError } from './api';
import { PageHead, useToast } from './ui';

interface Field {
  key: string;
  label: string;
  secret: boolean;
  placeholder?: string;
  help?: string;
}
interface Group {
  id: string;
  title: string;
  description: string;
  state: 'live' | 'planned';
  link?: { label: string; href: string };
  testable?: 'email';
  fields: Field[];
}
interface Status {
  key: string;
  source: 'admin' | 'server' | 'unset';
  display: string;
  updatedAt?: string;
}
interface Payload {
  groups: Group[];
  status: Status[];
}

const SOURCE_LABEL: Record<Status['source'], { text: string; tone: string }> = {
  admin: { text: 'Saved in admin', tone: 'green' },
  server: { text: 'Using server setting', tone: 'blue' },
  unset: { text: 'Not set', tone: 'gray' },
};

export function ConfigurationManager() {
  const { toast } = useToast();
  const [data, setData] = useState<Payload | null>(null);

  const load = useCallback(async () => {
    try {
      setData(await api<Payload>('/config'));
    } catch (e: any) {
      toast(e.message, 'err');
    }
  }, [toast]);
  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <PageHead
        title="Configuration"
        description="Paste your API keys here and the website starts using them straight away. Keys are encrypted when saved and are never shown again in full."
      />
      <div className="adm-settings">
        {data?.groups.map((g) => (
          <GroupCard key={g.id} group={g} status={data.status} onChanged={load} />
        ))}
        {!data && <p className="adm-help">Loading…</p>}
      </div>
    </>
  );
}

function GroupCard({ group, status, onChanged }: { group: Group; status: Status[]; onChanged: () => void }) {
  const { toast } = useToast();
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [testing, setTesting] = useState(false);
  const [err, setErr] = useState('');

  const st = (k: string) => status.find((s) => s.key === k);
  const dirty = Object.values(draft).some((v) => v.trim() !== '');

  const save = async () => {
    setBusy(true);
    setErr('');
    try {
      await api('/config', { method: 'PUT', body: { values: draft, clear: [] } });
      setDraft({});
      toast(`${group.title} saved`);
      onChanged();
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Could not save.');
    } finally {
      setBusy(false);
    }
  };

  const clear = async (key: string) => {
    if (!window.confirm('Remove this saved value? The website will fall back to the server setting, if any.')) return;
    try {
      await api('/config', { method: 'PUT', body: { values: {}, clear: [key] } });
      toast('Removed');
      onChanged();
    } catch (e: any) {
      toast(e.message, 'err');
    }
  };

  const test = async () => {
    setTesting(true);
    try {
      const r = await api<{ message?: string }>('/config/test', { method: 'POST', body: { service: 'email' } });
      toast(r.message || 'Test email sent to you');
    } catch (e: any) {
      toast(e.message || 'Test failed', 'err');
    } finally {
      setTesting(false);
    }
  };

  return (
    <section className="adm-card" aria-labelledby={`c-${group.id}`}>
      <div className="adm-card-head">
        <div>
          <h3 id={`c-${group.id}`}>
            {group.title}{' '}
            <span className={`adm-badge ${group.state === 'live' ? 'green' : 'gray'}`}>{group.state === 'live' ? 'In use' : 'Coming soon'}</span>
          </h3>
          <p>{group.description}</p>
          {group.link && (
            <p>
              <a href={group.link.href} target="_blank" rel="noreferrer">
                {group.link.label} ↗
              </a>
            </p>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {group.testable === 'email' && (
            <button className="adm-btn sm" disabled={testing} onClick={test}>
              {testing ? 'Sending…' : 'Send test email'}
            </button>
          )}
          <button className="adm-btn primary sm" disabled={!dirty || busy} onClick={save}>
            {busy ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>
      <div className="adm-card-body">
        {err && <div className="adm-alert">{err}</div>}
        <div className="adm-grid">
          {group.fields.map((f) => {
            const s = st(f.key);
            const src = SOURCE_LABEL[s?.source || 'unset'];
            return (
              <div key={f.key} className="adm-field">
                <label htmlFor={`f-${f.key}`}>
                  {f.label} <span className={`adm-badge ${src.tone}`}>{src.text}</span>
                </label>
                <input
                  id={`f-${f.key}`}
                  className="adm-input"
                  type={f.secret ? 'password' : 'text'}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={s && s.source !== 'unset' ? `${s.display}  (leave blank to keep)` : f.placeholder}
                  value={draft[f.key] ?? ''}
                  onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
                />
                {f.help && <p className="adm-help">{f.help}</p>}
                {s?.source === 'admin' && (
                  <button type="button" className="adm-btn sm" onClick={() => clear(f.key)}>
                    Remove saved value
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
