'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2 } from 'lucide-react';
import { submitForm } from '../utils/submitForm';

interface Props {
  service: string | null;
  onClose: () => void;
}

const field =
  'w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-[15px] text-[#2C1A12] outline-none focus:border-[#E17726] focus:ring-2 focus:ring-[#E17726]/20';
const label = 'block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2';

export const BookingRequestModal: React.FC<Props> = ({ service, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState('');

  useEffect(() => {
    if (!service) return;
    setRef('');
    document.body.style.overflow = 'hidden';
    const t = new Date();
    t.setDate(t.getDate() + 1);
    setDate(t.toISOString().split('T')[0]);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [service, onClose]);

  if (!service || typeof document === 'undefined') return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await submitForm('booking', {
      name,
      email,
      phone,
      subject: `Booking: ${service}`,
      service,
      preferredDate: date,
      guests,
      message: notes,
    });
    setBusy(false);
    if (!res.ok) {
      window.alert(res.error);
      return;
    }
    setRef(res.reference || 'JD-NEW');
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto no-scrollbar"
      style={{ textTransform: 'none' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-xl rounded-3xl bg-gradient-to-br from-[#fffaf1] to-[#fdf1de] p-6 sm:p-8 shadow-2xl my-8 font-sans [text-transform:none]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {ref ? (
          <div className="text-center py-8">
            <CheckCircle2 className="w-14 h-14 mx-auto text-emerald-600" />
            <h2 className="font-serif font-bold text-2xl text-[#2C1A12] mt-4">Request received</h2>
            <p className="text-stone-600 mt-2">
              Hare Krishna! We will contact you shortly to confirm your {service}.
            </p>
            <p className="mt-4 text-sm text-stone-500">
              Reference: <span className="font-semibold text-[#C2570C]">{ref}</span>
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-7 py-3 rounded-full bg-gradient-to-r from-[#C2570C] to-[#E17726] text-white font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C2570C]">Booking request</div>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#2C1A12] mt-2">{service}</h2>
            <div className="w-14 h-[3px] rounded bg-gradient-to-r from-[#C2570C] to-[#E9A23B] my-4" />

            <div className="space-y-4">
              <div>
                <label className={label}>Full name</label>
                <input required className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Radhika Sharma" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={label}>Phone</label>
                  <input required type="tel" className={field} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className={label}>Email</label>
                  <input required type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={label}>Preferred date</label>
                  <input required type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div>
                  <label className={label}>Number of people</label>
                  <input type="number" min={1} className={field} value={guests} onChange={(e) => setGuests(e.target.value)} placeholder="e.g. 25" />
                </div>
              </div>
              <div>
                <label className={label}>Details / location</label>
                <textarea rows={3} className={field} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Place, route, any special request…" />
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="mt-6 w-full px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C2570C] to-[#E17726] text-white font-semibold shadow-lg shadow-[#E17726]/30 disabled:opacity-60 cursor-pointer"
            >
              {busy ? 'Sending…' : 'Submit booking request'}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
};
