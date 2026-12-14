'use client';

import React, { useEffect, useState } from 'react';
import { ImageIcon, Plus, Trash2, X } from 'lucide-react';
import { COLLECTION_MAP, type Field } from './config';
import { api } from './api';
import { MediaPickerModal } from './MediaLibrary';

interface Props {
  field: Field;
  value: any;
  onChange: (v: any) => void;
  error?: string;
  canWrite: boolean;
}

export function FieldInput({ field, value, onChange, error, canWrite }: Props) {
  const id = `f-${field.key}`;
  const ro = field.readOnly || !canWrite;

  const body = (() => {
    switch (field.type) {
      case 'textarea':
        return (
          <textarea id={id} className="adm-textarea" value={value ?? ''} readOnly={ro} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
        );
      case 'select':
        return <SelectInput id={id} field={field} value={value ?? ''} onChange={onChange} disabled={ro} />;
      case 'checks':
        return (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px' }}>
            {field.options?.map((o) => {
              const on = Array.isArray(value) && value.includes(o);
              return (
                <label key={o} style={{ display: 'inline-flex', gap: 6, alignItems: 'center', fontSize: 14, textTransform: 'capitalize' }}>
                  <input
                    type="checkbox"
                    checked={on}
                    disabled={ro}
                    onChange={() => onChange(on ? value.filter((x: string) => x !== o) : [...(Array.isArray(value) ? value : []), o])}
                  />
                  {o}
                </label>
              );
            })}
          </div>
        );
      case 'boolean':
        return (
          <label className="adm-switch">
            <input id={id} type="checkbox" checked={!!value} disabled={ro} onChange={(e) => onChange(e.target.checked)} />
            <i />
            <span>{value ? 'Yes' : 'No'}</span>
          </label>
        );
      case 'number':
        return (
          <input
            id={id}
            className="adm-input"
            type="number"
            inputMode="decimal"
            min={field.min}
            step={field.step ?? 1}
            value={value ?? ''}
            readOnly={ro}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value === '' ? '' : e.target.value)}
          />
        );
      case 'tags':
        return <TagsInput id={id} value={Array.isArray(value) ? value : []} onChange={onChange} readOnly={ro} />;
      case 'lines':
        return (
          <textarea
            id={id}
            className="adm-textarea"
            value={Array.isArray(value) ? value.join('\n') : value ?? ''}
            readOnly={ro}
            placeholder={field.placeholder || 'One item per line'}
            onChange={(e) => onChange(e.target.value.split('\n'))}
          />
        );
      case 'image':
        return <ImageInput value={value ?? ''} onChange={onChange} readOnly={ro} canWrite={canWrite} />;
      case 'rows':
        return <RowsInput field={field} value={Array.isArray(value) ? value : []} onChange={onChange} readOnly={ro} />;
      default:
        return (
          <input
            id={id}
            className="adm-input"
            type={field.type === 'date' ? 'date' : field.type === 'email' ? 'email' : field.type === 'tel' ? 'tel' : field.type === 'url' ? 'url' : 'text'}
            value={value ?? ''}
            readOnly={ro}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        );
    }
  })();

  return (
    <div className={`adm-field ${error ? 'err' : ''}`}>
      <label htmlFor={id}>
        {field.label}
        {field.required && <span className="req"> *</span>}
      </label>
      {body}
      {error ? <span className="adm-help" style={{ color: 'var(--danger)' }}>{error}</span> : field.help ? <span className="adm-help">{field.help}</span> : null}
    </div>
  );
}

function SelectInput({ id, field, value, onChange, disabled }: { id: string; field: Field; value: string; onChange: (v: string) => void; disabled?: boolean }) {
  const [remote, setRemote] = useState<string[] | null>(null);
  useEffect(() => {
    if (!field.optionsFrom) return;
    const target = COLLECTION_MAP[field.optionsFrom];
    let live = true;
    api<{ rows: Record<string, any>[] }>(`/${field.optionsFrom}?pageSize=100`)
      .then((r) => live && setRemote(r.rows.map((x) => String(x[target.titleField] ?? '')).filter(Boolean)))
      .catch(() => live && setRemote([]));
    return () => {
      live = false;
    };
  }, [field.optionsFrom]);

  const base = field.optionsFrom ? remote ?? [] : field.options ?? [];
  // keep a value that is no longer in the list visible instead of silently dropping it
  const options = value && !base.includes(value) ? [...base, value] : base;
  return (
    <select id={id} className="adm-select" value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
      <option value="">{field.placeholder || (field.optionsFrom && remote === null ? 'Loading…' : 'Select…')}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function TagsInput({ id, value, onChange, readOnly }: { id: string; value: string[]; onChange: (v: string[]) => void; readOnly?: boolean }) {
  const [draft, setDraft] = useState('');
  const add = () => {
    const parts = draft
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!parts.length) return;
    onChange(Array.from(new Set([...value, ...parts])));
    setDraft('');
  };
  return (
    <div className="adm-tags">
      {value.map((t) => (
        <span key={t} className="adm-tag">
          {t}
          {!readOnly && (
            <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))}>
              <X size={12} />
            </button>
          )}
        </span>
      ))}
      {!readOnly && (
        <input
          id={id}
          value={draft}
          placeholder={value.length ? '' : 'Type and press Enter'}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              add();
            } else if (e.key === 'Backspace' && !draft && value.length) onChange(value.slice(0, -1));
          }}
          onBlur={add}
        />
      )}
    </div>
  );
}

function ImageInput({ value, onChange, readOnly, canWrite }: { value: string; onChange: (v: string) => void; readOnly?: boolean; canWrite: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="adm-img-field">
      <div className="adm-img-prev" style={value ? { backgroundImage: `url(${value})`, borderStyle: 'solid' } : undefined}>
        {!value && <ImageIcon />}
      </div>
      <div style={{ display: 'grid', gap: 8, flex: 1, minWidth: 0 }}>
        <input className="adm-input" value={value} readOnly={readOnly} placeholder="Image address, or choose from the library" onChange={(e) => onChange(e.target.value)} />
        {!readOnly && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="adm-btn sm" onClick={() => setOpen(true)}>
              <ImageIcon /> Choose from library
            </button>
            {value && (
              <button type="button" className="adm-btn sm danger" onClick={() => onChange('')}>
                Remove
              </button>
            )}
          </div>
        )}
      </div>
      {open && (
        <MediaPickerModal
          canWrite={canWrite}
          onClose={() => setOpen(false)}
          onPick={(url) => {
            onChange(url);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

function RowsInput({ field, value, onChange, readOnly }: { field: Field; value: Record<string, any>[]; onChange: (v: Record<string, any>[]) => void; readOnly?: boolean }) {
  const cols = field.columns || [];
  const template = [...cols.map((c) => c.width || '1fr'), readOnly ? '' : '34px'].join(' ').trim();
  const update = (i: number, key: string, v: any) => onChange(value.map((r, idx) => (idx === i ? { ...r, [key]: v } : r)));
  return (
    <div className="adm-rows">
      <div className="adm-rows-head" style={{ gridTemplateColumns: template }}>
        {cols.map((c) => (
          <span key={c.key}>{c.label}</span>
        ))}
        {!readOnly && <span />}
      </div>
      {value.map((row, i) => (
        <div key={i} className="adm-rows-row" style={{ gridTemplateColumns: template }}>
          {cols.map((c) => (
            <input
              key={c.key}
              className="adm-input"
              style={{ minHeight: 36 }}
              type={c.type === 'number' ? 'number' : 'text'}
              step={c.type === 'number' ? 'any' : undefined}
              min={c.type === 'number' ? 0 : undefined}
              value={row[c.key] ?? ''}
              readOnly={readOnly}
              aria-label={c.label}
              onChange={(e) => update(i, c.key, e.target.value)}
            />
          ))}
          {!readOnly && (
            <button type="button" className="adm-icon-btn danger" aria-label="Remove row" onClick={() => onChange(value.filter((_, idx) => idx !== i))}>
              <Trash2 />
            </button>
          )}
        </div>
      ))}
      {!readOnly && (
        <div className="adm-rows-foot">
          <button type="button" className="adm-btn sm" onClick={() => onChange([...value, Object.fromEntries(cols.map((c) => [c.key, c.type === 'number' ? (c.key === 'quantity' ? 1 : 0) : '']))])}>
            <Plus /> Add row
          </button>
        </div>
      )}
    </div>
  );
}
