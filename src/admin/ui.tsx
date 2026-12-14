'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarDays,
  Check,
  GraduationCap,
  HandHeart,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Mail,
  Newspaper,
  Quote,
  ScrollText,
  Settings,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Ticket,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import type { StatusDef } from './config';

const ICONS: Record<string, LucideIcon> = {
  Users,
  BookOpen,
  CalendarDays,
  Newspaper,
  Quote,
  GraduationCap,
  HandHeart,
  HelpCircle,
  Sparkles,
  Inbox,
  Mail,
  Star,
  ShoppingBag,
  UserRound,
  Ticket,
  Image: ImageIcon,
  Settings,
  Shield,
  ScrollText,
  LayoutDashboard,
  KeyRound,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = ICONS[name] || Sparkles;
  return <C className={className} aria-hidden="true" />;
}

export function Badge({ status, defs }: { status: string | null | undefined; defs?: StatusDef[] }) {
  if (!status) return null;
  const def = defs?.find((d) => d.value === status);
  return <span className={`adm-badge ${def?.tone || 'gray'}`}>{def?.label || status}</span>;
}

/* ---------------- toasts ---------------- */

interface Toast {
  id: number;
  text: string;
  kind: 'ok' | 'err';
}
const ToastCtx = createContext<{ toast: (text: string, kind?: 'ok' | 'err') => void }>({ toast: () => {} });
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const counter = useRef(0);
  const toast = useCallback((text: string, kind: 'ok' | 'err' = 'ok') => {
    const id = ++counter.current;
    setItems((cur) => [...cur.slice(-3), { id, text, kind }]);
    setTimeout(() => setItems((cur) => cur.filter((t) => t.id !== id)), kind === 'err' ? 6500 : 3200);
  }, []);
  const value = useMemo(() => ({ toast }), [toast]);
  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div className="adm-toasts" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={`adm-toast ${t.kind === 'err' ? 'err' : ''}`}>
            {t.kind === 'err' ? <AlertTriangle /> : <Check />}
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------------- confirm dialog ---------------- */

interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
}
const ConfirmCtx = createContext<(o: ConfirmOptions) => Promise<boolean>>(async () => false);
export const useConfirm = () => useContext(ConfirmCtx);

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<(ConfirmOptions & { resolve: (v: boolean) => void }) | null>(null);
  const confirm = useCallback((o: ConfirmOptions) => new Promise<boolean>((resolve) => setState({ ...o, resolve })), []);
  const close = (v: boolean) => {
    state?.resolve(v);
    setState(null);
  };
  useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <ConfirmCtx.Provider value={confirm}>
      {children}
      {state && (
        <>
          <div className="adm-overlay" onClick={() => close(false)} />
          <div className="adm-modal" role="alertdialog" aria-modal="true" aria-labelledby="adm-confirm-title">
            <h3 id="adm-confirm-title">{state.title}</h3>
            <p>{state.message}</p>
            <div className="adm-modal-actions">
              <button className="adm-btn" onClick={() => close(false)}>
                Cancel
              </button>
              <button className={`adm-btn ${state.danger ? 'danger solid' : 'primary'}`} onClick={() => close(true)} autoFocus>
                {state.confirmLabel || 'Confirm'}
              </button>
            </div>
          </div>
        </>
      )}
    </ConfirmCtx.Provider>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <ConfirmProvider>{children}</ConfirmProvider>
    </ToastProvider>
  );
}

export function useEscape(handler: () => void, active = true) {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && handler();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handler, active]);
}

export function CloseButton({ onClick, label = 'Close' }: { onClick: () => void; label?: string }) {
  return (
    <button className="adm-icon-btn" onClick={onClick} aria-label={label}>
      <X />
    </button>
  );
}

export function PageHead({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <div className="adm-head">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children && <div className="adm-head-actions">{children}</div>}
    </div>
  );
}
