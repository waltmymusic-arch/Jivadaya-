'use client';

import React from 'react';
import { motion } from 'motion/react';
import { OFFERINGS_DATA, type Offering } from '../data/offerings';
import { useContent } from '../utils/siteContent';
import {
  BookOpen,
  Bus,
  Car,
  Landmark,
  CalendarHeart,
  GraduationCap,
  HeartHandshake,
  Sprout,
  ArrowUpRight,
  Phone,
  Sparkles,
} from 'lucide-react';

const ICONS: Record<string, React.ElementType> = {
  BookOpen,
  Bus,
  Car,
  Landmark,
  CalendarHeart,
  GraduationCap,
  HeartHandshake,
  Sprout,
  Sparkles,
};

const IMG = '/jivadaya-official/';
const STEPS = [
  { n: '01', t: 'Choose a service', d: 'Pick the seva or program that fits your need.' },
  { n: '02', t: 'Share your details', d: 'Fill the short booking form online.' },
  { n: '03', t: 'We confirm', d: 'A devotee contacts you to finalise date and details.' },
  { n: '04', t: 'Receive blessings', d: 'Take part in the seva and receive prasadam.' },
];

export const OurServicesPage: React.FC<{ onNavigate?: (id: string) => void }> = ({ onNavigate }) => {
  const SERVICES = useContent<Offering>('offerings', OFFERINGS_DATA);
  return (
    <div
      className="bg-[#FAF5EB] text-[#2C1A12] min-h-screen"
      style={{ textTransform: 'none' }}
    >
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24 bg-gradient-to-b from-[#fff6e6] via-[#FAF5EB] to-[#FAF5EB]">
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#E17726]/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 w-[380px] h-[380px] rounded-full bg-[#E9A23B]/15 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E17726]/10 border border-[#E17726]/25 text-xs font-semibold tracking-[0.25em] uppercase text-[#C2570C]"
            >
              <Sparkles className="w-3.5 h-3.5" /> Our Services
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 font-serif font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#1f1409]"
            >
              Serving Krishna, <span className="text-[#C2570C]">serving you</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-5 max-w-xl text-base sm:text-lg text-stone-600 leading-relaxed"
            >
              Jivadaya, a not-for-profit initiative of ISKCON Pune, offers sacred ceremonies, book distribution,
              festivals and learning, all with the mission of distributing the compassion of Lord Chaitanya to all.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button
                type="button"
                onClick={() => onNavigate?.('bookings')}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C2570C] to-[#E17726] text-white font-semibold shadow-lg shadow-[#E17726]/30 hover:scale-[1.03] transition cursor-pointer"
              >
                Book a service
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.('contact')}
                className="px-7 py-3.5 rounded-full border-2 border-[#C2570C]/50 text-[#C2570C] hover:bg-[#C2570C] hover:text-white transition font-semibold cursor-pointer"
              >
                Talk to us
              </button>
            </motion.div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone-600">
              {['Online booking', 'Traditional ceremonies', 'Open to everyone'].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E17726]" /> {t}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative min-w-0 grid grid-cols-5 grid-rows-2 gap-4 h-[380px] sm:h-[460px]"
          >
            <img src={IMG + 'hero-mobile-nvcc.jpeg'} alt="Book distribution" className="col-span-3 row-span-2 w-full h-full object-cover rounded-3xl shadow-xl" />
            <img src={IMG + 'festival-rathyatra-crowd.jpg'} alt="Ratha Yatra festival" className="col-span-2 w-full h-full object-cover rounded-3xl shadow-xl" />
            <img src={IMG + 'service-bhagavatam-sthapanam.jpg'} alt="Bhagavatam Sthapanam" className="col-span-2 w-full h-full object-cover rounded-3xl shadow-xl" />
            <div className="absolute -bottom-5 left-6 px-5 py-3 rounded-2xl bg-white shadow-xl border border-[#ecdcc4]">
              <div className="text-[11px] font-semibold tracking-widest uppercase text-[#C2570C]">ISKCON Pune NVCC</div>
              <div className="font-serif font-bold text-[#1f1409]">Seva with devotion</div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Services grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C2570C]">What we offer</div>
          <h2 className="mt-3 font-serif font-bold text-3xl sm:text-4xl">Services for every devotee and seeker</h2>
          <div className="w-14 h-[3px] rounded bg-gradient-to-r from-[#C2570C] to-[#E9A23B] mx-auto mt-5" />
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon] || Sparkles;
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-[#ecdcc4] shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-[11px] font-semibold tracking-wider uppercase text-[#C2570C]">
                    {s.tag}
                  </span>
                  <div className="absolute -bottom-6 right-5 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C2570C] to-[#E17726] text-white flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-6 pt-8">
                  <h3 className="font-serif font-bold text-2xl text-[#1f1409]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-stone-600">{s.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-stone-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E17726] shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onNavigate?.(s.target)}
                    className="mt-6 pt-5 border-t border-stone-100 inline-flex items-center justify-between w-full text-[15px] font-semibold text-[#C2570C] group-hover:text-[#8a3a08] cursor-pointer"
                  >
                    <span>{s.cta}</span>
                    <span className="w-9 h-9 rounded-full border border-[#C2570C]/40 flex items-center justify-center group-hover:bg-[#C2570C] group-hover:text-white transition">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-[#ecdcc4] py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center">
            <div className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C2570C]">How it works</div>
            <h2 className="mt-3 font-serif font-bold text-3xl sm:text-4xl">Simple, from request to blessings</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.n} className="relative rounded-2xl bg-[#FAF5EB] border border-[#ecdcc4] p-6">
                <div className="font-serif font-bold text-4xl text-[#E17726]/40">{s.n}</div>
                <div className="mt-2 font-semibold text-lg">{s.t}</div>
                <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#C2570C] to-[#E17726] text-white p-10 sm:p-14 text-center shadow-2xl">
          <Sprout className="absolute -right-6 -bottom-6 w-48 h-48 text-white/10" />
          <h2 className="relative font-serif font-bold text-3xl sm:text-4xl">Hare Krishna! How can we serve you?</h2>
          <p className="relative mt-3 max-w-xl mx-auto text-amber-50/90">
            Book a service online or reach out to us and a devotee will guide you.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate?.('bookings')}
              className="px-7 py-3.5 rounded-full bg-white text-[#8a3a08] font-semibold hover:scale-[1.03] transition cursor-pointer"
            >
              Go to bookings
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/60 font-semibold hover:bg-white/10 transition cursor-pointer"
            >
              <Phone className="w-4 h-4" /> Contact us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurServicesPage;
