/** Sends a website form to the admin Inbox. Never throws: returns { ok, reference?, error? }. */
export type FormType = 'contact' | 'ticket' | 'booking' | 'seva' | 'enrollment' | 'rsvp' | 'newsletter' | 'review' | 'order';

export interface SubmitResult {
  ok: boolean;
  reference?: string;
  error?: string;
}

export async function submitForm(type: FormType, fields: Record<string, unknown>): Promise<SubmitResult> {
  try {
    const clean: Record<string, unknown> = { type };
    for (const [k, v] of Object.entries(fields)) {
      if (v === undefined || v === null || v === '') continue;
      clean[k] = typeof v === 'object' ? JSON.stringify(v) : v;
    }
    const res = await fetch('/api/public/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(clean),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, error: data.error || 'Could not send. Please try again.' };
    return { ok: true, reference: data.reference };
  } catch {
    return { ok: false, error: 'Network problem. Please check your connection and try again.' };
  }
}
