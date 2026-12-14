'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { SETTINGS_SECTIONS, can, type Role, type SettingsSection } from './config';
import { api, ApiError } from './api';
import { PageHead, useToast } from './ui';
import { FieldInput } from './FieldInput';

type Values = Record<string, Record<string, any>>;

export function SettingsForm({ role }: { role: Role }) {
  const canWrite = can(role, 'system', 'write');
  const [values, setValues] = useState<Values | null>(null);
  const { toast } = useToast();

  const load = useCallback(async () => {
    try {
      setValues(await api<Values>('/settings'));
    } catch (e: any) {
      toast(e.message, 'err');
    }
  }, [toast]);
  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <PageHead title="Settings" description="Contact details, links and defaults used across the website. Changes here are saved section by section." />
      <div className="adm-settings">
        {SETTINGS_SECTIONS.map((s) => (
          <SectionCard key={s.key} section={s} initial={values?.[s.key]} canWrite={canWrite} onSaved={(v) => setValues((cur) => (cur ? { ...cur, [s.key]: v } : cur))} />
        ))}
      </div>
    </>
  );
}

function SectionCard({ section, initial, canWrite, onSaved }: { section: SettingsSection; initial?: Record<string, any>; canWrite: boolean; onSaved: (v: Record<string, any>) => void }) {
  const { toast } = useToast();
  const [draft, setDraft] = useState<Record<string, any>>({});
  const [saved, setSaved] = useState<Record<string, any>>({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (initial) {
      setDraft(initial);
      setSaved(initial);
    }
  }, [initial]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  const save = async () => {
    setBusy(true);
    setErr('');
    try {
      const all = await api<Values>('/settings', { method: 'PUT', body: { section: section.key, values: draft } });
      onSaved(all[section.key]);
      toast(`${section.title} saved`);
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Could not save.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="adm-card" aria-labelledby={`s-${section.key}`}>
      <div className="adm-card-head">
        <div>
          <h3 id={`s-${section.key}`}>{section.title}</h3>
          <p>{section.description}</p>
        </div>
        {canWrite && (
          <button className="adm-btn primary sm" disabled={!dirty || busy || !initial} onClick={save}>
            {busy ? 'Saving…' : dirty ? 'Save' : 'Saved'}
          </button>
        )}
      </div>
      <div className="adm-card-body">
        {err && <div className="adm-alert" role="alert" style={{ marginBottom: 14 }}>{err}</div>}
        {!initial ? (
          <div className="adm-skel" style={{ height: 40 }} />
        ) : (
          <div className="adm-grid">
            {section.fields.map((f) => (
              <div key={f.key} className={!f.half || f.type === 'textarea' || f.type === 'image' ? 'full' : ''}>
                <FieldInput field={f} value={draft[f.key]} onChange={(v) => setDraft((d) => ({ ...d, [f.key]: v }))} canWrite={canWrite} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
