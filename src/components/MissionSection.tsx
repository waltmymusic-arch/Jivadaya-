import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const jivadayaMercyImg = '/assets/images/jivadaya_mercy_beings_1787140125454.jpg';
const pureVedanticImg = '/assets/images/pure_vedantic_literature_1787140151884.jpg';
const sacredManuscriptsImg = '/assets/images/sacred_manuscripts_heritage_1787140176250.jpg';
const selflessSevaImg = '/assets/images/selfless_service_seva_1787140202082.jpg';

interface MissionSectionProps {
  onNavigateToStore?: () => void;
}

export const MissionSection: React.FC<MissionSectionProps> = () => {
  const pillars = [
    {
      image: jivadayaMercyImg,
      title: 'Jiva Daya (Universal Mercy)',
      subtitle: 'Kindness to All Beings',
      description: 'Extending unconditional non-violence (Ahimsa) to every living soul—human, animal, and nature—recognizing the divine sparkle in all.',
    },
    {
      image: pureVedanticImg,
      title: 'Pure Vedantic Literature',
      subtitle: 'Uncompromised Spiritual Truth',
      description: 'Publishing classical commentaries with word-for-word Sanskrit transliteration, preserving eternal wisdom without modern distortion.',
    },
    {
      image: sacredManuscriptsImg,
      title: 'Preservation of Sacred Heritage',
      subtitle: 'Digitizing Fragile Manuscripts',
      description: 'Rescuing and restoring ancient palm-leaf scriptures so that future generations inherit unblemished philosophical light.',
    },
    {
      image: selflessSevaImg,
      title: 'Selfless Service (Seva)',
      subtitle: 'Nourishing Body & Spirit',
      description: 'Pairing literature distribution with daily free vegetarian prasadam meals to undernourished communities across the globe.',
    }
  ];

  return (
    <div id="mission">
      {/* CHAPTER 2: OUR MISSION */}
      <section className="py-24 bg-[#F8F5EE] border-b border-[#E8DFC8]/60 text-[#2E1F14] relative overflow-hidden">
        {/* Subtle delicate grain/parchment texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#e17726_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight"
            >
              Who are we ?
            </motion.h2>

            <p className="font-cursive text-2xl sm:text-3xl lg:text-4xl text-[#C85A17] pt-1">
              Jiva Daya — Universal Mercy & Compassion for All Souls
            </p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[#574D45] font-light leading-relaxed max-w-2xl mx-auto"
            >
              "In a world consumed by material speed, JIVADAYA serves as an anchor of timeless light—delivering wisdom literature that heals hearts and inspires selfless love."
            </motion.p>
          </div>

          {/* Uiverse 3D Flip Mission Cards with Artwork Images */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {pillars.map((pillar, idx) => {
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className="uiverse-card group cursor-pointer"
                >
                  {/* FRONT CONTENT (Visible by default, scales to 0 on hover) */}
                  <div className="card-front-content w-full h-full">
                    {/* Top half full-bleed image touching every top corner */}
                    <div className="w-full h-52 sm:h-56 relative overflow-hidden flex-shrink-0 bg-stone-100">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Bottom half content meeting image halfway */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between items-center text-center space-y-2">
                      <div className="space-y-1.5">
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2E1F14] leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-bold text-[#E17726] uppercase tracking-wider">
                          {pillar.subtitle}
                        </p>
                      </div>

                      <div className="pt-1">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-stone-100 text-[11px] font-semibold text-stone-600 border border-stone-200 shadow-2xs">
                          <span className="w-2 h-2 rounded-full bg-[#E17726] animate-pulse" />
                          Hover to reveal
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* ROTATING 3D REVEAL CONTENT (Rotates from -90deg bottom on hover) */}
                  <div className="uiverse-card__content">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 border-b border-stone-100 pb-3">
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#E17726]/30 flex-shrink-0 shadow-xs">
                          <img
                            src={pillar.image}
                            alt={pillar.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <h4 className="uiverse-card__title">
                            {pillar.title}
                          </h4>
                          <span className="text-xs font-bold text-[#E17726] uppercase tracking-wider block">
                            {pillar.subtitle}
                          </span>
                        </div>
                      </div>

                      <p className="uiverse-card__description">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-auto border-t border-stone-100 flex items-center justify-between text-sm font-bold text-[#E17726] group-hover:text-amber-800 transition-colors">
                      <span>Explore principles</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
