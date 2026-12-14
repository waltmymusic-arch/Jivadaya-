import React, { useState } from 'react';
import { submitForm } from '../utils/submitForm';
import { useContent } from '../utils/siteContent';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, GraduationCap, Clock, Award, Users, Sparkles, CheckCircle2, Play, ArrowRight, Bot, X, Calendar } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { NohoHeroSection } from './NohoHeroSection';
import { NohoQuoteSection } from './NohoQuoteSection';

import { COURSES_DATA, type Course } from '../data/courses';

interface CoursesSectionProps {
  onOpenVedicAi?: () => void;
  initialCategory?: string;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onOpenVedicAi, initialCategory = 'All' }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const [enrollSuccess, setEnrollSuccess] = useState<string | null>(null);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');

  // Keep selectedCategory synced if initialCategory changes
  React.useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  // Freeze the page behind the course popup so only the popup scrolls
  React.useEffect(() => {
    if (!selectedCourse) return;
    const lenis = (window as any).__lenis;
    lenis?.stop();
    const html = document.documentElement;
    const body = document.body;
    const sbw = window.innerWidth - html.clientWidth;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (sbw > 0) body.style.paddingRight = `${sbw}px`;
    return () => {
      lenis?.start();
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.paddingRight = '';
    };
  }, [selectedCourse]);

  const categories = ['All', 'Gita Study', 'Sanskrit', 'Vedanta', 'Meditation', 'Youth', 'Certificate'];

  const remoteCourses = useContent<Course>('courses', COURSES_DATA);
  const allCourses = React.useMemo(
    () => remoteCourses.map(c => ({ ...c, subtitle: c.subtitle ?? '', level: c.level ?? '', duration: c.duration ?? '', enrolled: c.enrolled ?? 0, rating: c.rating ?? 0, image: c.image ?? '', description: c.description ?? '', syllabus: c.syllabus ?? [], instructor: c.instructor ?? '' })),
    [remoteCourses]
  );

  const filteredCourses = selectedCategory === 'All'
    ? allCourses
    : allCourses.filter(c => c.category === selectedCategory);

  const handleEnrollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse) return;
    const res = await submitForm('enrollment', {
      name: studentName,
      email: studentEmail,
      subject: `Enrollment: ${selectedCourse.title}`,
      course: selectedCourse.title,
      courseId: selectedCourse.id,
    });
    if (!res.ok) {
      window.alert(res.error);
      return;
    }
    playSingingBowlSound();
    setEnrolledCourses(prev => [...prev, selectedCourse.id]);
    setEnrollSuccess(selectedCourse.title);
  };

  return (
    <div className="bg-[#FFFDFB] text-stone-900 relative min-h-screen">
      {/* Exact Noho Hero Section with Interactive Kinetic Animation & Image Mosaic */}
      <NohoHeroSection />

      {/* Noho Quote Section with Dynamic Mask Expansion/Reveal Cycle */}
      <NohoQuoteSection />

      <div className="pt-10 pb-6 sm:pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Category Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playPageTurnSound();
                setSelectedCategory(cat);
              }}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'bg-white text-stone-700 border border-amber-200 hover:border-orange-500 hover:bg-orange-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course, idx) => {
            const isEnrolled = enrolledCourses.includes(course.id);
            const open = () => {
              playPageTurnSound();
              setSelectedCourse(course);
              setEnrollSuccess(null);
            };
            return (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white border border-[#ecdcc4] shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
                style={{ textTransform: 'none' }}
              >
                <div className="relative h-56 overflow-hidden cursor-pointer" onClick={open}>
                  <img
                    src={course.image}
                    alt={course.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
                  <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/95 text-[11px] font-bold tracking-wider uppercase text-[#C2570C] shadow">
                    {course.category}
                  </span>
                  {course.featured && (
                    <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#C2570C] to-[#E17726] text-white text-[11px] font-bold tracking-wider uppercase shadow flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Featured
                    </span>
                  )}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2 text-white text-xs font-medium">
                    {course.duration && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-sm border border-white/20">
                        <Clock className="w-3.5 h-3.5" /> {course.duration}
                      </span>
                    )}
                    {course.level && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-sm border border-white/20">
                        <GraduationCap className="w-3.5 h-3.5" /> {course.level}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-6">
                  <h3 className="font-serif text-2xl font-bold leading-snug text-[#1f1409] group-hover:text-[#C2570C] transition-colors">
                    {course.title}
                  </h3>
                  {course.subtitle && <p className="mt-1.5 text-sm font-semibold text-[#C2570C]">{course.subtitle}</p>}
                  <p className="mt-3 text-[15px] leading-relaxed text-stone-600 line-clamp-3">{course.description}</p>

                  <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#FAF5EB] border border-[#ecdcc4] px-4 py-3">
                    <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C2570C] to-[#E17726] text-white flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold tracking-widest uppercase text-stone-500">Instructor</div>
                      <div className="text-sm font-semibold text-[#2C1A12] truncate">{course.instructor || 'ISKCON Pune faculty'}</div>
                    </div>
                  </div>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={open}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-[15px] transition-all cursor-pointer ${
                        isEnrolled
                          ? 'bg-emerald-700 text-white'
                          : 'bg-gradient-to-r from-[#C2570C] to-[#E17726] text-white shadow-lg shadow-[#E17726]/30 hover:shadow-xl hover:scale-[1.02]'
                      }`}
                    >
                      {isEnrolled ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> You’re enrolled
                        </>
                      ) : (
                        <>
                          View syllabus & enroll free <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Course Detail & Enrollment Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div
            className="fixed inset-0 z-[2000] bg-stone-950/75 backdrop-blur-md flex items-center justify-center p-4"
            style={{ textTransform: 'none' }}
            onClick={(e) => e.target === e.currentTarget && setSelectedCourse(null)}
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-gradient-to-br from-[#fffaf1] to-[#fdf1de] rounded-[2rem] text-stone-900 shadow-2xl max-h-[92vh] overflow-y-auto no-scrollbar"
            >
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 border border-stone-200 shadow flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {!enrollSuccess ? (
                <div>
                  <div className="relative h-48 sm:h-56 overflow-hidden rounded-t-[2rem]">
                    <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-16 text-white">
                      <span className="inline-block px-3 py-1 rounded-full bg-white/90 text-[11px] font-bold tracking-wider uppercase text-[#C2570C]">
                        {selectedCourse.category}
                      </span>
                      <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-tight">{selectedCourse.title}</h2>
                      {selectedCourse.subtitle && <p className="mt-1 text-sm sm:text-base text-amber-100">{selectedCourse.subtitle}</p>}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-6">
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { icon: Clock, k: 'Duration', v: selectedCourse.duration || '—' },
                        { icon: GraduationCap, k: 'Level', v: selectedCourse.level || '—' },
                        { icon: Award, k: 'Instructor', v: selectedCourse.instructor || 'ISKCON Pune' },
                      ].map(({ icon: Icon, k, v }) => (
                        <div key={k} className="rounded-2xl bg-white border border-[#ecdcc4] p-3.5 text-center">
                          <Icon className="w-5 h-5 mx-auto text-[#C2570C]" />
                          <div className="mt-1.5 text-[10px] font-bold tracking-widest uppercase text-stone-500">{k}</div>
                          <div className="text-sm font-semibold text-[#2C1A12] leading-tight mt-0.5">{v}</div>
                        </div>
                      ))}
                    </div>

                    <p className="text-[15px] leading-relaxed text-stone-600">{selectedCourse.description}</p>

                    {selectedCourse.syllabus.length > 0 && (
                      <div className="rounded-2xl bg-white border border-[#ecdcc4] p-5">
                        <h4 className="font-serif text-lg font-bold text-[#1f1409] flex items-center gap-2">
                          <BookOpen className="w-5 h-5 text-[#C2570C]" /> What you’ll learn
                        </h4>
                        <ol className="mt-4 space-y-3">
                          {selectedCourse.syllabus.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-[15px] text-stone-700">
                              <span className="w-7 h-7 rounded-full bg-[#E17726]/12 text-[#C2570C] text-xs font-bold flex items-center justify-center shrink-0 bg-orange-100">
                                {i + 1}
                              </span>
                              <span className="pt-0.5">{item}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    <form onSubmit={handleEnrollSubmit} className="rounded-2xl bg-white border border-[#ecdcc4] p-5 sm:p-6 space-y-4">
                      <div>
                        <h4 className="font-serif text-xl font-bold text-[#1f1409]">Enroll for free</h4>
                        <p className="text-sm text-stone-500 mt-0.5">No fee required. Share your details and we’ll be in touch.</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">Full name</label>
                          <input
                            type="text"
                            required
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                            placeholder="e.g. Radhika Sharma"
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF5EB]/60 border border-stone-200 text-[15px] focus:outline-none focus:border-[#E17726] focus:ring-2 focus:ring-[#E17726]/20"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">Email</label>
                          <input
                            type="email"
                            required
                            value={studentEmail}
                            onChange={(e) => setStudentEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 rounded-xl bg-[#FAF5EB]/60 border border-stone-200 text-[15px] focus:outline-none focus:border-[#E17726] focus:ring-2 focus:ring-[#E17726]/20"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C2570C] to-[#E17726] text-white font-semibold text-[15px] shadow-lg shadow-[#E17726]/30 hover:shadow-xl transition-all cursor-pointer"
                      >
                        Confirm enrollment
                      </button>
                    </form>
                  </div>
                </div>
              ) : (
                <div className="text-center py-14 px-6 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-[#1f1409]">Enrollment received</h3>
                  <p className="text-[15px] text-stone-600 max-w-md mx-auto leading-relaxed">
                    Hare Krishna, <span className="font-bold text-stone-900">{studentName}</span>! You’re registered for{' '}
                    <span className="font-bold text-[#C2570C]">{enrollSuccess}</span>. We’ll contact you at {studentEmail} with the details.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(null)}
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-[#C2570C] to-[#E17726] text-white font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};