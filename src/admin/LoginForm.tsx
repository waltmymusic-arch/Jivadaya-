'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Eye, EyeOff, Lock } from 'lucide-react';
import { api, ApiError } from './api';

export function LoginForm({ needsSetup }: { needsSetup: boolean }) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      await api(needsSetup ? '/auth/setup' : '/auth/login', { method: 'POST', body: needsSetup ? { name, email, password } : { email, password } });
      router.replace('/admin');
      router.refresh();
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Something went wrong. Please try again.');
      setBusy(false);
    }
  };

  return (
    <div className="adm-login">
      <div className="adm-login-art">
        <div className="adm-brand" style={{ padding: 0, position: 'relative', zIndex: 1 }}>
          <div className="adm-logo">J</div>
          <div>
            <b>Jivadaya</b>
            <span>Admin console</span>
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2>Run the website from one place.</h2>
          <p>Update books, events and stories, answer messages and keep everything in order, without touching any code.</p>
          <ul>
            <li><CheckCircle2 /> Edit content and see it on the site</li>
            <li><CheckCircle2 /> One inbox for every form</li>
            <li><CheckCircle2 /> Roles, so everyone sees only what they should</li>
          </ul>
        </div>
        <span style={{ position: 'relative', zIndex: 1, fontSize: 12.5, color: '#8e97bb' }}>© {new Date().getFullYear()} Jivadaya</span>
      </div>

      <div className="adm-login-form">
        <form onSubmit={submit} noValidate>
          <div>
            <h1>{needsSetup ? 'Create the owner account' : 'Welcome back'}</h1>
          </div>
          <p className="lead">{needsSetup ? 'This is the first time the console is opened. The account you create here becomes the owner.' : 'Sign in to manage the Jivadaya website.'}</p>

          {err && (
            <div className="adm-alert" role="alert">
              {err}
            </div>
          )}

          {needsSetup && (
            <div className="adm-field">
              <label htmlFor="l-name">Your name</label>
              <input id="l-name" className="adm-input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required autoFocus />
            </div>
          )}
          <div className="adm-field">
            <label htmlFor="l-email">User ID</label>
            <input id="l-email" className="adm-input" type="text" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required autoFocus={!needsSetup} />
          </div>
          <div className="adm-field">
            <label htmlFor="l-pw">Password</label>
            <div className="adm-pw">
              <input id="l-pw" className="adm-input" type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={needsSetup ? 'new-password' : 'current-password'} required style={{ paddingRight: 44 }} />
              <button type="button" className="adm-icon-btn" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>
                {show ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {needsSetup && <span className="adm-help">{process.env.NODE_ENV !== 'production' ? 'Local testing: any 3+ characters work.' : 'At least 10 characters with a letter and a number.'}</span>}
          </div>

          <button className="adm-btn primary" style={{ height: 44 }} disabled={busy}>
            <Lock /> {busy ? 'Please wait…' : needsSetup ? 'Create account and continue' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}
