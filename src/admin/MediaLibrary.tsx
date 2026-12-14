'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Copy, Search, Trash2, Upload } from 'lucide-react';
import { api, fmtBytes, fmtDate } from './api';
import { CloseButton, useConfirm, useEscape, useToast } from './ui';

interface MediaItem {
  id: string;
  filename: string;
  original_name: string;
  mime: string;
  size: number;
  url: string;
  uploaded_by: string;
  created_at: string;
}

interface Props {
  /** When given, the library works as a picker: clicking a file calls onPick. */
  onPick?: (item: MediaItem) => void;
  imagesOnly?: boolean;
  canWrite: boolean;
}

export function MediaLibrary({ onPick, imagesOnly, canWrite }: Props) {
  const { toast } = useToast();
  const confirm = useConfirm();
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    try {
      const data = await api<{ items: MediaItem[] }>(`/media?${imagesOnly ? 'kind=image&' : ''}q=${encodeURIComponent(q)}`);
      setItems(data.items);
    } catch (e: any) {
      toast(e.message, 'err');
      setItems([]);
    }
  }, [q, imagesOnly, toast]);

  useEffect(() => {
    const t = setTimeout(load, q ? 250 : 0);
    return () => clearTimeout(t);
  }, [load, q]);

  const upload = async (files: FileList | File[]) => {
    const list = Array.from(files);
    if (!list.length) return;
    setBusy(true);
    try {
      const form = new FormData();
      list.forEach((f) => form.append('files', f));
      const res = await api<{ items: MediaItem[] }>('/media', { method: 'POST', form });
      toast(`${res.items.length} file${res.items.length > 1 ? 's' : ''} uploaded`);
      await load();
      if (onPick && res.items.length === 1) onPick(res.items[0]);
    } catch (e: any) {
      toast(e.message, 'err');
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const remove = async (item: MediaItem) => {
    const ok = await confirm({
      title: 'Delete this file?',
      message: `"${item.original_name}" will be removed. Pages that still use it will show a broken image.`,
      confirmLabel: 'Delete file',
      danger: true,
    });
    if (!ok) return;
    try {
      await api(`/media/${item.id}`, { method: 'DELETE' });
      toast('File deleted');
      load();
    } catch (e: any) {
      toast(e.message, 'err');
    }
  };

  const copy = async (item: MediaItem) => {
    try {
      await navigator.clipboard.writeText(new URL(item.url, window.location.origin).toString());
      toast('Address copied');
    } catch {
      toast('Could not copy. Select the address manually.', 'err');
    }
  };

  const isImage = (m: MediaItem) => m.mime.startsWith('image/');

  return (
    <div>
      {canWrite && (
        <div
          className={`adm-drop ${over ? 'over' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            upload(e.dataTransfer.files);
          }}
        >
          <Upload style={{ width: 26, height: 26, margin: '0 auto 8px', display: 'block' }} />
          <div>
            <b>Drop files here</b> or{' '}
            <button type="button" className="adm-btn sm" onClick={() => fileRef.current?.click()} disabled={busy}>
              {busy ? 'Uploading…' : 'Choose files'}
            </button>
          </div>
          <div className="adm-help" style={{ marginTop: 8 }}>
            Images up to 10 MB (JPG, PNG, WebP, GIF). PDF, MP3 and MP4 up to 25 MB.
          </div>
          <input
            ref={fileRef}
            type="file"
            hidden
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif,application/pdf,audio/mpeg,video/mp4"
            onChange={(e) => e.target.files && upload(e.target.files)}
          />
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0 14px' }}>
        <div className="adm-search" style={{ margin: 0 }}>
          <Search />
          <input className="adm-input" placeholder="Search files" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search files" />
        </div>
        <span className="adm-help">{items ? `${items.length} file${items.length === 1 ? '' : 's'}` : ''}</span>
      </div>

      {items === null ? (
        <div className="adm-media-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="adm-media">
              <div className="pic adm-skel" style={{ borderRadius: 0 }} />
              <div className="meta">
                <div className="adm-skel" style={{ width: '70%' }} />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="adm-empty">
          <div className="ico">
            <Upload />
          </div>
          <h3>{q ? 'No files match your search' : 'No files yet'}</h3>
          <p>{q ? 'Try a different name.' : 'Uploaded pictures and documents appear here so you can reuse them anywhere.'}</p>
        </div>
      ) : (
        <div className="adm-media-grid">
          {items.map((m) => (
            <div
              key={m.id}
              className={`adm-media ${onPick ? 'pick' : ''}`}
              onClick={onPick ? () => onPick(m) : undefined}
              role={onPick ? 'button' : undefined}
              tabIndex={onPick ? 0 : undefined}
              onKeyDown={onPick ? (e) => (e.key === 'Enter' || e.key === ' ') && onPick(m) : undefined}
            >
              <div className="pic" style={isImage(m) ? { backgroundImage: `url(${m.url})` } : undefined}>
                {!isImage(m) && m.mime.split('/')[1]}
              </div>
              <div className="meta">
                <b title={m.original_name}>{m.original_name}</b>
                <span>
                  {fmtBytes(m.size)} · {fmtDate(m.created_at)}
                </span>
              </div>
              {!onPick && (
                <div className="tools">
                  <button type="button" onClick={() => copy(m)} aria-label="Copy address" title="Copy address">
                    <Copy />
                  </button>
                  {canWrite && (
                    <button type="button" className="danger" onClick={() => remove(m)} aria-label="Delete file" title="Delete">
                      <Trash2 />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function MediaPickerModal({ onClose, onPick, canWrite }: { onClose: () => void; onPick: (url: string) => void; canWrite: boolean }) {
  useEscape(onClose);
  return (
    <>
      <div className="adm-overlay" style={{ zIndex: 110 }} onClick={onClose} />
      <div className="adm-modal wide" style={{ zIndex: 111 }} role="dialog" aria-modal="true" aria-label="Choose an image">
        <div className="adm-drawer-head">
          <div>
            <h2>Choose an image</h2>
            <p>Pick one from the library or upload a new one.</p>
          </div>
          <CloseButton onClick={onClose} />
        </div>
        <div style={{ padding: 22, overflowY: 'auto' }}>
          <MediaLibrary imagesOnly canWrite={canWrite} onPick={(m) => onPick(m.url)} />
        </div>
      </div>
    </>
  );
}
