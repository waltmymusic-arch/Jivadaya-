import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquareText, Sparkles, HelpCircle, ChevronDown, Bot } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

export const ContactSection: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  // AI Wisdom Assistant State
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const faqs = [
    {
      q: 'How are Jivadaya books subsidized for free distribution?',
      a: 'Through patron donations and store sales margin. 100% of profits from retail book sales are funneled into printing free editions for public libraries, rural schools, and correctional facilities.'
    },
    {
      q: 'Are Jivadaya editions translated directly from original Sanskrit?',
      a: 'Yes. Every verse includes word-for-word Sanskrit transliteration, English translation, and authoritative purports based on recognized acharyas.'
    },
    {
      q: 'Can I request a Jivadaya Mobile Library van to visit our university or city?',
      a: 'Yes! Simply use our Services form or contact our coordinator to schedule a mobile van visit.'
    }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSingingBowlSound();
    setFormSent(true);
  };

  const handleAskWisdomAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    playSingingBowlSound();
    setAiLoading(true);
    setAiResponse(null);

    try {
      const res = await fetch('/api/wisdom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: aiQuery, context: 'Contact Page AI Assistant' }),
      });
      const data = await res.json();
      setAiResponse(data.answer || 'Peace and light to your seeking heart.');
    } catch (err) {
      setAiResponse('The ancient texts remind us that patience is the first ornament of wisdom. Ask again shortly.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#FFFDFB] text-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E17726]/15 border border-[#E17726]/40 text-[#2E1F14] text-xs font-cinzel tracking-widest uppercase font-bold"
          >
            <Mail className="w-3.5 h-3.5 text-[#E17726]" />
            <span>Sacred Communication</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight"
          >
            Contact & Wisdom Inquiry
          </motion.h2>

          <p className="font-cursive text-2xl sm:text-3xl text-[#E17726] pt-1">
            Connect with Monastic Scholars, Seekers & Guidance Mentors
          </p>
        </div>

        {/* AI Wisdom Assistant Interactive Banner */}
        <div className="mt-16 bg-gradient-to-br from-[#FFF9F3] via-[#FFEEDF] to-[#FCDDBF] rounded-3xl p-8 border-2 border-[#E17726]/40 shadow-2xl space-y-4 text-[#2E1F14]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#E17726]/20 border border-[#E17726] flex items-center justify-center">
              <Bot className="w-5 h-5 text-[#E17726] animate-pulse" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#2E1F14]">
                Ask the JIVADAYA Wisdom AI Assistant
              </h3>
              <p className="text-xs text-stone-700">
                Powered by Gemini AI — Ask any question on Bhagavad Gita, Karma, Meditation, or Compassion.
              </p>
            </div>
          </div>

          <form onSubmit={handleAskWisdomAi} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder="e.g. 'What does Bhagavad Gita say about dealing with stress and anxiety?'"
              className="flex-1 px-4 py-3 rounded-full bg-white border border-[#E17726]/40 text-xs text-[#2E1F14] focus:outline-none focus:border-[#E17726]"
            />
            <button
              type="submit"
              disabled={aiLoading}
              className="px-6 py-3 rounded-full bg-[#E17726] text-white font-bold text-xs hover:bg-[#2E1F14] transition-colors flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>{aiLoading ? 'COMMUNING...' : 'ASK WISDOM AI'}</span>
            </button>
          </form>

          {aiResponse && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl bg-white border border-[#E17726]/40 text-[#2E1F14] text-xs leading-relaxed space-y-2 shadow-sm"
            >
              <div className="font-cinzel text-[#E17726] text-[10px] tracking-widest uppercase font-bold">
                Vedantic Guidance Answer:
              </div>
              <p className="italic font-serif text-sm text-[#2E1F14]">{aiResponse}</p>
            </motion.div>
          )}
        </div>

        {/* Form & FAQ Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-stone-200/90 shadow-xl space-y-6">
            <h3 className="font-serif text-2xl font-bold text-[#2E1F14]">
              Send a Direct Message
            </h3>

            {!formSent ? (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Devendra Verma"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-xs text-amber-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-300 mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Write your inquiry or feedback..."
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-xs text-amber-100 focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-amber-700 text-amber-100 font-bold text-xs tracking-wider hover:bg-amber-600 transition-colors shadow-lg flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>TRANSMIT MESSAGE</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-3">
                <Sparkles className="w-10 h-10 text-amber-400 mx-auto" />
                <h4 className="font-serif text-xl font-bold text-amber-100">
                  Message Delivered, {senderName}!
                </h4>
                <p className="text-xs text-stone-300">
                  Our secretarial team will review your message and reply promptly.
                </p>
              </div>
            )}
          </div>

          {/* FAQ Accordions */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif text-2xl font-bold text-amber-100 mb-4 flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              <span>Frequently Asked Questions</span>
            </h3>

            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-stone-900 rounded-2xl border border-amber-900/30 overflow-hidden"
                >
                  <button
                    onClick={() => {
                      playPageTurnSound();
                      setActiveFaq(isOpen ? null : idx);
                    }}
                    className="w-full px-6 py-4 text-left flex items-center justify-between font-serif text-sm font-bold text-amber-100 hover:text-amber-300 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 text-xs text-stone-300 font-light leading-relaxed border-t border-amber-900/20 pt-2">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
