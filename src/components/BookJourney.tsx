import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { JOURNEY_STEPS } from '../data/journey';
import { Scroll, BookOpen, Sparkles, Truck, HeartHandshake, Sun, ChevronRight, ChevronLeft } from 'lucide-react';
import { playPageTurnSound } from '../utils/sound';

export const BookJourney: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStepRef = useRef(0);
  activeStepRef.current = activeStepIndex;

  const lastStepTimeRef = useRef(0);
  const touchStartYRef = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);

  const STEP_COOLDOWN = 380; // Fast, responsive single-scroll step transition
  const isLockedRef = useRef(false);
  const unlockedDirectionRef = useRef<'down' | 'up' | null>(null);

  const lockScroll = () => {
    if (isLockedRef.current) return;
    isLockedRef.current = true;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  };

  const unlockScroll = () => {
    if (!isLockedRef.current) return;
    isLockedRef.current = false;
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  };

  const alignSectionInView = () => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const sectionDocTop = window.scrollY + rect.top;
    const sectionHeight = section.offsetHeight;
    const vh = window.innerHeight;
    const navbarHeight = 70; // Height of sticky top header/navigation

    const availableHeight = vh - navbarHeight;

    let targetScroll: number;
    if (sectionHeight <= availableHeight) {
      // Perfectly center vertically in the visible area below the navbar
      const topPadding = navbarHeight + Math.max(0, (availableHeight - sectionHeight) / 2);
      targetScroll = Math.max(0, sectionDocTop - topPadding);
    } else {
      // If content is taller than available height, align just beneath the navbar with comfortable headroom
      targetScroll = Math.max(0, sectionDocTop - (navbarHeight + 10));
    }

    window.scrollTo({ top: targetScroll, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    const tryLock = (isDown: boolean, isUp: boolean) => {
      const section = sectionRef.current;
      if (!section || isLockedRef.current) return false;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      // Check whether user is entering the section from top or bottom
      const enteringFromTop = isDown && rect.top <= 140 && rect.top >= -250 && rect.bottom >= 300;
      const enteringFromBottom = isUp && rect.bottom >= vh - 140 && rect.bottom <= vh + 300 && rect.top <= 140;
      const inLockZone = enteringFromTop || enteringFromBottom;

      if (!inLockZone) {
        if (rect.bottom < -80 || rect.top > vh + 80) {
          unlockedDirectionRef.current = null;
        }
        return false;
      }

      if (unlockedDirectionRef.current === 'down') {
        if (isDown) return false;
        unlockedDirectionRef.current = null;
      }

      if (unlockedDirectionRef.current === 'up') {
        if (isUp) return false;
        unlockedDirectionRef.current = null;
      }

      alignSectionInView();
      lockScroll();
      lastStepTimeRef.current = Date.now() - 250;

      if (isUp) {
        setActiveStepIndex(JOURNEY_STEPS.length - 1);
      } else if (isDown) {
        setActiveStepIndex(0);
      }

      return true;
    };

    const handleWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const delta = e.deltaY;
      if (Math.abs(delta) < 5) return;

      const isDown = delta > 0;
      const isUp = delta < 0;

      // Lock trigger when scrolling into section
      if (!isLockedRef.current) {
        if (tryLock(isDown, isUp)) {
          e.preventDefault();
        }
        return;
      }

      // IF ALREADY LOCKED
      e.preventDefault();
      e.stopPropagation();

      const currentIndex = activeStepRef.current;
      const now = Date.now();

      if (isDown) {
        if (currentIndex < JOURNEY_STEPS.length - 1) {
          if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
            lastStepTimeRef.current = now;
            playPageTurnSound();
            setActiveStepIndex(currentIndex + 1);
          }
        } else {
          // At final step 5
          if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
            unlockScroll();
            unlockedDirectionRef.current = 'down';
            window.scrollBy({ top: 150, behavior: 'smooth' });
          }
        }
      } else if (isUp) {
        if (currentIndex > 0) {
          if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
            lastStepTimeRef.current = now;
            playPageTurnSound();
            setActiveStepIndex(currentIndex - 1);
          }
        } else {
          // At first step 0
          if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
            unlockScroll();
            unlockedDirectionRef.current = 'up';
            window.scrollBy({ top: -150, behavior: 'smooth' });
          }
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const touchY = e.touches[0].clientY;
      const delta = touchStartYRef.current - touchY;
      if (Math.abs(delta) < 15) return;

      const isDown = delta > 0;
      const isUp = delta < 0;

      if (!isLockedRef.current) {
        if (tryLock(isDown, isUp)) {
          if (e.cancelable) e.preventDefault();
        }
        return;
      }

      if (e.cancelable) e.preventDefault();
      touchStartYRef.current = touchY;

      const currentIndex = activeStepRef.current;
      const now = Date.now();

      if (isDown) {
        if (currentIndex < JOURNEY_STEPS.length - 1) {
          if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
            lastStepTimeRef.current = now;
            playPageTurnSound();
            setActiveStepIndex(currentIndex + 1);
          }
        } else if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
          unlockScroll();
          unlockedDirectionRef.current = 'down';
          window.scrollBy({ top: 150, behavior: 'smooth' });
        }
      } else if (isUp) {
        if (currentIndex > 0) {
          if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
            lastStepTimeRef.current = now;
            playPageTurnSound();
            setActiveStepIndex(currentIndex - 1);
          }
        } else if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
          unlockScroll();
          unlockedDirectionRef.current = 'up';
          window.scrollBy({ top: -150, behavior: 'smooth' });
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const isDown = ['ArrowDown', 'PageDown', ' '].includes(e.key);
      const isUp = ['ArrowUp', 'PageUp'].includes(e.key);
      if (!isDown && !isUp) return;

      if (!isLockedRef.current) {
        if (tryLock(isDown, isUp)) {
          e.preventDefault();
        }
        return;
      }

      e.preventDefault();

      const currentIndex = activeStepRef.current;
      const now = Date.now();

      if (isDown) {
        if (currentIndex < JOURNEY_STEPS.length - 1) {
          if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
            lastStepTimeRef.current = now;
            playPageTurnSound();
            setActiveStepIndex(currentIndex + 1);
          }
        } else if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
          unlockScroll();
          unlockedDirectionRef.current = 'down';
          window.scrollBy({ top: 150, behavior: 'smooth' });
        }
      } else if (isUp) {
        if (currentIndex > 0) {
          if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
            lastStepTimeRef.current = now;
            playPageTurnSound();
            setActiveStepIndex(currentIndex - 1);
          }
        } else if (now - lastStepTimeRef.current >= STEP_COOLDOWN) {
          unlockScroll();
          unlockedDirectionRef.current = 'up';
          window.scrollBy({ top: -150, behavior: 'smooth' });
        }
      }
    };

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();

      if (!isLockedRef.current) {
        if (rect.top > window.innerHeight) {
          if (activeStepRef.current !== 0) {
            setActiveStepIndex(0);
          }
          unlockedDirectionRef.current = null;
        } else if (rect.bottom < 0) {
          if (activeStepRef.current !== JOURNEY_STEPS.length - 1) {
            setActiveStepIndex(JOURNEY_STEPS.length - 1);
          }
          unlockedDirectionRef.current = null;
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      unlockScroll();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const getStepIcon = (name: string) => {
    switch (name) {
      case 'Scroll': return Scroll;
      case 'BookOpen': return BookOpen;
      case 'Sparkles': return Sparkles;
      case 'Truck': return Truck;
      case 'HeartHandshake': return HeartHandshake;
      case 'Sun': return Sun;
      default: return BookOpen;
    }
  };

  const currentStep = JOURNEY_STEPS[activeStepIndex];
  const StepIcon = getStepIcon(currentStep.iconName);

  const handleStepNext = () => {
    const now = Date.now();
    if (now - lastStepTimeRef.current >= 350 && activeStepIndex < JOURNEY_STEPS.length - 1) {
      lastStepTimeRef.current = now;
      playPageTurnSound();
      setActiveStepIndex(prev => prev + 1);
      alignSectionInView();
    }
  };

  const handleStepPrev = () => {
    const now = Date.now();
    if (now - lastStepTimeRef.current >= 350 && activeStepIndex > 0) {
      lastStepTimeRef.current = now;
      playPageTurnSound();
      setActiveStepIndex(prev => prev - 1);
      alignSectionInView();
    }
  };

  return (
    <section 
      id="journey" 
      ref={sectionRef}
      className="relative bg-[#FFFDFB] text-stone-900 min-h-screen pt-4 pb-10 sm:pt-6 sm:pb-14 flex flex-col justify-center overflow-hidden"
    >
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#E17726]/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col justify-center my-auto">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-1.5 sm:space-y-2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#2E1F14] tracking-tight"
            >
              The Journey of a Book
            </motion.h2>

            <p className="font-cursive text-lg sm:text-2xl lg:text-2xl text-[#E17726]">
              From Ancient Palm Leaves to Modern Hearts
            </p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xs sm:text-sm text-stone-700 font-light leading-relaxed hidden sm:block"
            >
              Scroll to explore the sacred pathway of a spiritual manuscript—from ancient Sanskrit translation to pristine printing, worldwide mobile distribution, and ultimate reader awakening.
            </motion.p>
          </div>

          {/* Timeline Progress Bar Stepper (Desktop & Tablet) */}
          <div className="mt-5 sm:mt-7 relative hidden md:block">
            {/* Progress connecting line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-stone-300 -translate-y-1/2 z-0" />
            <motion.div
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-[#E17726] via-amber-500 to-[#2E1F14] -translate-y-1/2 z-0"
              initial={false}
              animate={{ width: `${(activeStepIndex / (JOURNEY_STEPS.length - 1)) * 100}%` }}
              transition={{ duration: 0.4 }}
            />

            {/* Stepper Indicators */}
            <div className="relative z-10 flex items-center justify-between">
              {JOURNEY_STEPS.map((step, idx) => {
                const IconComp = getStepIcon(step.iconName);
                const isActive = activeStepIndex === idx;
                const isPassed = activeStepIndex > idx;

                return (
                  <div
                    key={step.stepNumber}
                    className="group relative flex flex-col items-center select-none cursor-default"
                  >
                    <div
                      className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#E17726] border-[#2E1F14] text-white scale-125 shadow-[0_0_20px_rgba(225,119,38,0.5)]'
                          : isPassed
                          ? 'bg-[#FFE8D1] border-[#E17726] text-[#E17726]'
                          : 'bg-white border-stone-300 text-stone-600'
                      }`}
                    >
                      <IconComp className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>

                    <span className={`mt-2 text-[10px] sm:text-xs font-cinzel font-semibold tracking-wider transition-colors ${
                      isActive ? 'text-[#E17726] font-bold scale-105' : 'text-stone-600'
                    }`}>
                      STEP 0{step.stepNumber}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Stepper Controls */}
          <div className="md:hidden mt-4 flex items-center justify-between bg-white p-2.5 rounded-xl border border-[#E17726]/30 shadow-md">
            <button
              onClick={handleStepPrev}
              disabled={activeStepIndex === 0}
              className="p-1.5 rounded-lg bg-stone-100 text-[#2E1F14] disabled:opacity-30 hover:bg-[#E17726] hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-cinzel tracking-widest text-[#2E1F14] uppercase font-bold">
              Step {activeStepIndex + 1} of {JOURNEY_STEPS.length}
            </span>
            <button
              onClick={handleStepNext}
              disabled={activeStepIndex === JOURNEY_STEPS.length - 1}
              className="p-1.5 rounded-lg bg-stone-100 text-[#2E1F14] disabled:opacity-30 hover:bg-[#E17726] hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Active Step Content Showcase Card */}
          <div className="mt-4 sm:mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.stepNumber}
                initial={{ opacity: 0, y: 25, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -25, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#E17726]/30 p-4 sm:p-6 lg:p-7 shadow-xl backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center"
              >
                {/* Left Column: Icon & High-level Metadata */}
                <div className="lg:col-span-5 space-y-3 sm:space-y-4 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-[#E17726]/20 pb-4 lg:pb-0 lg:pr-6">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto lg:mx-0 rounded-2xl bg-gradient-to-br from-[#FFE7CD] to-[#FFF6EC] border-2 border-[#E17726]/40 p-[1.5px] shadow-md flex items-center justify-center">
                    <div className="w-full h-full bg-[#FFF2E2] rounded-2xl flex items-center justify-center">
                      <StepIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#E17726]" />
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] sm:text-xs font-cinzel text-[#E17726] tracking-[0.25em] uppercase font-bold">
                      PHASE {currentStep.stepNumber} OF 06
                    </span>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-serif font-bold text-[#2E1F14] mt-0.5">
                      {currentStep.title}
                    </h3>
                    <p className="text-xs font-serif italic text-stone-600 mt-0.5">
                      {currentStep.subtitle}
                    </p>
                  </div>

                  <div className="inline-block px-3 py-1 rounded-lg bg-[#fff8f0] border border-[#E17726]/30 text-xs font-bold text-[#2E1F14]">
                    ⚡ Key Benchmark: {currentStep.highlightStat}
                  </div>
                </div>

                {/* Right Column: Detailed Story Narrative */}
                <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                  <p className="text-xs sm:text-sm text-stone-800 font-normal leading-relaxed">
                    {currentStep.description}
                  </p>

                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#fdf8f2] border border-[#E17726]/20 space-y-1">
                    <h4 className="text-[10px] sm:text-xs font-cinzel text-[#E17726] uppercase tracking-widest font-bold flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#E17726]" />
                      <span>Deep Insight & Seva Detail</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-normal italic">
                      "{currentStep.detailStory}"
                    </p>
                  </div>

                  {/* Navigation Next/Prev buttons inside card */}
                  <div className="flex items-center justify-between pt-2.5 border-t border-stone-200">
                    <button
                      onClick={handleStepPrev}
                      disabled={activeStepIndex === 0}
                      className="text-xs font-semibold text-stone-600 disabled:opacity-30 hover:text-[#E17726] transition-colors flex items-center space-x-1 cursor-pointer"
                    >
                      <span>← Previous Step</span>
                    </button>

                    <span className="text-[10px] font-cinzel text-stone-600 hidden sm:inline-block tracking-wider uppercase">
                      SCROLL PAGE TO ADVANCE ({activeStepIndex + 1}/6)
                    </span>

                    <button
                      onClick={handleStepNext}
                      disabled={activeStepIndex === JOURNEY_STEPS.length - 1}
                      className="px-5 py-2 rounded-full bg-gradient-to-r from-[#E17726] via-[#F59E0B] to-[#E17726] text-white text-xs font-bold disabled:opacity-40 hover:shadow-lg hover:shadow-orange-500/30 transition-all flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Next Phase</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
    </section>
  );
};
