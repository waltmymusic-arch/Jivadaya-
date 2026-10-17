import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data/services';
import { ServiceItem } from '../types';
import { Truck, BookPlus, MessageCircleHeart, FileText, CheckCircle2, X } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [requesterName, setRequesterName] = useState('');
  const [requesterContact, setRequesterContact] = useState('');
  const [requestNotes, setRequestNotes] = useState('');

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Truck': return Truck;
      case 'BookPlus': return BookPlus;
      case 'MessageCircleHeart': return MessageCircleHeart;
      case 'FileText': return FileText;
      default: return BookPlus;
    }
  };

  const handleOpenRequest = (service: ServiceItem) => {
    playPageTurnSound();
    setSelectedService(service);
    setRequestSubmitted(false);
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    playSingingBowlSound();
    setRequestSubmitted(true);
  };

  return (
    <section id="services" className="py-24 bg-[#fdfbf7] text-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-cinzel tracking-widest uppercase"
          >
            <MessageCircleHeart className="w-3.5 h-3.5 text-amber-700" />
            <span>Selfless Offerings</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-900 tracking-tight"
          >
            JIVADAYA Community Services
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-stone-600 font-light leading-relaxed"
          >
            In addition to publication, we offer free spiritual guidance, mobile library visits, institutional book donations, and manuscript preservation.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service, idx) => {
            const IconComp = getServiceIcon(service.icon);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-sm hover:shadow-xl hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 group-hover:bg-amber-800 group-hover:text-amber-100 transition-colors">
                    <IconComp className="w-7 h-7" />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-amber-800 uppercase tracking-wider mt-1">
                      {service.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-stone-600 font-light leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center space-x-2 text-xs text-stone-700">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-stone-100">
                  <button
                    onClick={() => handleOpenRequest(service)}
                    className="w-full py-3 rounded-full bg-amber-100 text-amber-950 font-bold text-xs tracking-wider hover:bg-amber-800 hover:text-amber-100 transition-colors shadow-sm"
                  >
                    {service.actionLabel}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Service Request Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[2000] bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white border border-stone-300 rounded-3xl p-8 text-stone-900 shadow-2xl"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-1 rounded-full text-stone-400 hover:text-stone-800"
              >
                <X className="w-6 h-6" />
              </button>

              {!requestSubmitted ? (
                <form onSubmit={handleSubmitRequest} className="space-y-6">
                  <div>
                    <span className="text-xs font-cinzel text-amber-800 tracking-widest uppercase font-bold">
                      Service Enquiry
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">
                      {selectedService.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-stone-700 font-medium mb-1">
                        Your Name / Institution Name
                      </label>
                      <input
                        type="text"
                        required
                        value={requesterName}
                        onChange={(e) => setRequesterName(e.target.value)}
                        placeholder="e.g. St. Jude High School / Ananya Sen"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-stone-700 font-medium mb-1">
                        Contact Phone / Email
                      </label>
                      <input
                        type="text"
                        required
                        value={requesterContact}
                        onChange={(e) => setRequesterContact(e.target.value)}
                        placeholder="e.g. +1 555-0192 or info@school.edu"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-stone-700 font-medium mb-1">
                        Additional Notes / Location Details
                      </label>
                      <textarea
                        rows={3}
                        value={requestNotes}
                        onChange={(e) => setRequestNotes(e.target.value)}
                        placeholder="Specify location, preferred dates, or specific manuscript details..."
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-amber-800 text-amber-100 font-bold text-xs tracking-wider hover:bg-amber-900 transition-colors shadow-lg"
                  >
                    SUBMIT SEVA REQUEST
                  </button>
                </form>
              ) : (
                <div className="text-center space-y-4 py-4">
                  <CheckCircle2 className="w-12 h-12 text-amber-800 mx-auto animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-stone-900">
                    Request Received, {requesterName}!
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Our local Jivadaya coordinator will contact you at {requesterContact} within 24 hours to finalize details.
                  </p>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-6 py-2.5 rounded-full bg-amber-800 text-amber-100 text-xs font-bold"
                  >
                    CLOSE WINDOW
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
