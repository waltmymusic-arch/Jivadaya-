import React, { useState, useEffect } from 'react';
import { submitForm } from '../utils/submitForm';
import { motion, AnimatePresence } from 'motion/react';
import { EVENTS_DATA } from '../data/events';
import { getStoredEvents, EVENTS_CHANGED_EVENT } from '../utils/eventsManager';
import { EventItem } from '../types';
import { Calendar, MapPin, Clock, Users, Sparkles, CheckCircle2, X } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { ValentinProjectsSection } from './valentin/ValentinProjectsSection';

export const EventsSection: React.FC = () => {
  const [eventsList, setEventsList] = useState<EventItem[]>(() => {
    return typeof window !== 'undefined' ? getStoredEvents() : EVENTS_DATA;
  });

  useEffect(() => {
    const handleSync = () => {
      setEventsList(getStoredEvents());
    };
    window.addEventListener(EVENTS_CHANGED_EVENT, handleSync);
    return () => window.removeEventListener(EVENTS_CHANGED_EVENT, handleSync);
  }, []);

  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [attendeeName, setAttendeeName] = useState('');
  const [attendeeEmail, setAttendeeEmail] = useState('');

  const handleOpenRsvp = (event: EventItem) => {
    playPageTurnSound();
    setSelectedEvent(event);
    setRsvpSuccess(false);
  };

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await submitForm('rsvp', {
      name: attendeeName,
      email: attendeeEmail,
      subject: selectedEvent ? `RSVP: ${selectedEvent.title}` : 'Event RSVP',
      event: selectedEvent?.title,
      eventId: selectedEvent?.id,
    });
    if (!res.ok) {
      window.alert(res.error);
      return;
    }
    playSingingBowlSound();
    setRsvpSuccess(true);
  };

  // Temporary visibility flag for Upcoming Global Events (flip to true to restore)
  const SHOW_UPCOMING_GLOBAL_EVENTS = false;

  return (
    <section id="events" className="bg-[#FFFDFB] text-stone-900 relative">
      {/* Brand Clients Section with interactive sliding card effect */}
      <ValentinProjectsSection />

      {SHOW_UPCOMING_GLOBAL_EVENTS && (
        <>
          <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E17726]/15 border border-[#E17726]/40 text-[#2E1F14] text-xs font-cinzel font-bold tracking-widest uppercase"
          >
            <Calendar className="w-3.5 h-3.5 text-[#E17726]" />
            <span>Spiritual Gatherings & Expos</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight"
          >
            Upcoming Global Events
          </motion.h2>

          <p className="font-cursive text-2xl sm:text-3xl text-[#E17726] pt-1">
            Sacred Gatherings, Kirtans & Festival Celebrations
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-stone-800 font-medium leading-relaxed"
          >
            Join scholars, monks, and seekers in international book fairs, silent meditation retreats, and youth leadership summits.
          </motion.p>
        </div>

        {/* Events Cards Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {eventsList.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="bg-white rounded-3xl p-8 border border-stone-200/90 shadow-sm hover:shadow-2xl hover:border-[#E17726] transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-[10px] font-cinzel font-bold tracking-widest uppercase border border-orange-200">
                    {event.type}
                  </span>
                  {event.isOnlineAvailable && (
                    <span className="text-[10px] text-emerald-700 font-semibold flex items-center space-x-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Live Stream Available</span>
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl font-bold text-stone-900 group-hover:text-orange-600 transition-colors">
                  {event.title}
                </h3>

                <p className="text-xs text-stone-600 font-normal leading-relaxed">
                  {event.description}
                </p>

                <div className="grid grid-cols-2 gap-4 py-3 border-y border-amber-100 text-xs text-stone-700 font-medium">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-orange-600" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-orange-600" />
                    <span>{event.city}, {event.country}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-orange-600" />
                    <span>{event.registeredCount} / {event.capacity} Registered</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-serif italic text-orange-900 font-semibold">
                  Speaker: {event.speaker}
                </span>

                <button
                  onClick={() => handleOpenRsvp(event)}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 text-white text-xs font-bold hover:from-orange-500 hover:to-amber-500 transition-all shadow-md shadow-orange-900/20"
                >
                  RSVP & RESERVE SEAT
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* RSVP Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-[2000] bg-stone-900/60 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white border border-amber-300 rounded-3xl p-8 text-stone-900 shadow-2xl"
            >
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 p-1 rounded-full text-stone-400 hover:text-stone-800"
              >
                <X className="w-6 h-6" />
              </button>

              {!rsvpSuccess ? (
                <form onSubmit={handleRsvpSubmit} className="space-y-6">
                  <div>
                    <span className="text-xs font-cinzel text-orange-700 tracking-widest uppercase font-bold">
                      Seat Reservation
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">
                      {selectedEvent.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-1">
                      {selectedEvent.date} • {selectedEvent.location}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-stone-700 font-medium mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={attendeeName}
                        onChange={(e) => setAttendeeName(e.target.value)}
                        placeholder="e.g. Radheshyam Sharma"
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-stone-700 font-medium mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={attendeeEmail}
                        onChange={(e) => setAttendeeEmail(e.target.value)}
                        placeholder="e.g. seeker@wisdom.org"
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold text-xs tracking-wider hover:from-orange-500 hover:to-amber-500 transition-all shadow-lg shadow-orange-900/20 uppercase"
                  >
                    CONFIRM RESERVATION & CALENDAR PASS
                  </button>
                </form>
              ) : (
                <div className="text-center space-y-4 py-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-stone-900">
                    Seat Confirmed, {attendeeName}!
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    A calendar invitation (.ics) and entry pass have been emailed to {attendeeEmail}. We look forward to welcoming you to {selectedEvent.title}.
                  </p>
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="px-6 py-2.5 rounded-full bg-orange-600 text-white text-xs font-bold shadow-md"
                  >
                    CLOSE WINDOW
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
        </>
      )}
    </section>
  );
};
