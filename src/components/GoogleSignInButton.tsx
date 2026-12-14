'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * "Continue with Google" using Google Identity Services.
 * Needs NEXT_PUBLIC_GOOGLE_CLIENT_ID (OAuth "Web application" client from Google Cloud Console, with this
 * site's address added under "Authorized JavaScript origins"). Without it the button explains it isn't set up.
 */

let cachedClientId: string | null = null;
async function fetchClientId(): Promise<string> {
  if (cachedClientId !== null) return cachedClientId;
  try {
    const r = await fetch('/api/public/config', { cache: 'no-store' });
    const d = await r.json();
    cachedClientId = String(d.googleClientId || '');
  } catch {
    return '';
  }
  return cachedClientId;
}

declare global {
  interface Window {
    google?: any;
  }
}

let scriptPromise: Promise<void> | null = null;
function loadGsi() {
  if (typeof window === 'undefined') return Promise.reject();
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => {
        scriptPromise = null;
        reject(new Error('Could not load Google sign-in.'));
      };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

export const GoogleSignInButton: React.FC<{
  onCredential: (idToken: string) => void;
  onError?: (message: string) => void;
  text?: 'continue_with' | 'signup_with' | 'signin_with';
  disabled?: boolean;
}> = ({ onCredential, onError, text = 'continue_with', disabled }) => {
  const holder = useRef<HTMLDivElement | null>(null);
  const cb = useRef(onCredential);
  cb.current = onCredential;
  const [ready, setReady] = useState(false);
  const [clientId, setClientId] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    fetchClientId().then((id) => alive && setClientId(id));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!clientId) return;
    let cancelled = false;
    loadGsi()
      .then(() => {
        if (cancelled || !holder.current) return;
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (resp: { credential?: string }) => {
            if (resp?.credential) cb.current(resp.credential);
          },
          ux_mode: 'popup',
        });
        holder.current.innerHTML = '';
        window.google.accounts.id.renderButton(holder.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text,
          shape: 'pill',
          logo_alignment: 'left',
          width: Math.min(400, Math.max(240, holder.current.clientWidth || 340)),
        });
        setReady(true);
      })
      .catch(() => onError?.('Could not load Google sign-in. Check your connection and try again.'));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, clientId]);

  if (!clientId) {
    return (
      <button
        type="button"
        onClick={() => onError?.('Google sign-in is not switched on yet. The site owner needs to add a Google Client ID.')}
        className="w-full flex items-center justify-center gap-3 rounded-full border border-stone-300 bg-white py-2.5 text-[15px] font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
      >
        <GoogleG /> Continue with Google
      </button>
    );
  }

  return (
    <div className={disabled ? 'pointer-events-none opacity-60' : ''}>
      <div ref={holder} className="flex justify-center min-h-[44px]" />
      {!ready && <div className="text-center text-[13px] text-stone-400 -mt-8">Loading Google…</div>}
    </div>
  );
};

const GoogleG = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
    <path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3.1-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
  </svg>
);
