import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, GraduationCap, Clock, Award, Users, Sparkles, CheckCircle2, Play, ArrowRight, Bot, X, Calendar } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

interface Course {
  id: string;
  title: string;
  subtitle: string;
  level: string;
  duration: string;
  category: string;
  enrolled: number;
  rating: number;
  image: string;
  description: string;
  syllabus: string[];
  instructor: string;
  featured?: boolean;
}

const COURSES_DATA: Course[] = [
  {
    id: 'gita-101',
    title: 'Bhagavad Gita Unveiled',
    subtitle: '8-Week Deep Dive into the Yoga of Action & Wisdom',
    level: 'Beginner to Intermediate',
    duration: '8 Weeks (16 Sessions)',
    category: 'Gita Study',
    enrolled: 2450,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
    description: 'A chapter-by-chapter exploration of Sri Krishna\'s dialogue with Arjuna on the battlefield of Kurukshetra. Learn practical applications for decision making, mental peace, and spiritual purpose.',
    syllabus: [
      'Chapter 1-3: Arjuna\'s Dilemma, Immortality of the Soul & Karma Yoga',
      'Chapter 4-6: Divine Knowledge, Renunciation & Meditation Science',
      'Chapter 7-12: Royal Knowledge, Cosmic Vision & Devotional Yoga',
      'Chapter 13-18: The Three Modes of Nature & Ultimate Liberation'
    ],
    instructor: 'Swami Vedananda & Senior Scholars',
    featured: true,
  },
  {
    id: 'sanskrit-basics',
    title: 'Essential Sanskrit for Scripture Reading',
    subtitle: 'Master Devanagari Script & Word-by-Word Verse Breakdown',
    level: 'Beginner',
    duration: '4 Weeks (8 Sessions)',
    category: 'Sanskrit',
    enrolled: 1820,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    description: 'Learn to read, pronounce, and understand sacred Sanskrit shlokas in their authentic form. Gain clarity on root words, sandhi rules, and chanting meters.',
    syllabus: [
      'Devanagari Alphabet, Vowels & Consonants',
      'Pronunciation & Phonetic Accuracy',
      'Common Sanskrit Words in Shlokas',
      'Step-by-step Verse Parsing Workshop'
    ],
    instructor: 'Dr. Rameshvar Shastri (Sanskrit Scholar)',
    featured: true,
  },
  {
    id: 'upanisad-mind',
    title: 'Upanishadic Wisdom & The Modern Mind',
    subtitle: 'Vedantic Science of Self-Realization & Stress Mastery',
    level: 'Intermediate',
    duration: '6 Weeks (12 Sessions)',
    category: 'Vedanta',
    enrolled: 1340,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
    description: 'Explore selected mantras from Katha, Isha, and Taittiriya Upanishads. Discover ancient methodologies for overcoming anxiety, ego, and existential confusion.',
    syllabus: [
      'Isha Upanishad: Divine Immanence & Universal Harmony',
      'Katha Upanishad: Nachiketa\'s 3 Boons & Conquest of Death',
      'Mandukya Upanishad: The 4 States of Consciousness (Om Meditation)',
      'Integrating Vedantic Insight into Daily Life'
    ],
    instructor: 'Acharya Shankarananda',
  },
  {
    id: 'mantra-science',
    title: 'The Science of Mantra & Chanting',
    subtitle: 'Phonetic Precision, Breath Regulation & Japa Meditation',
    level: 'All Levels',
    duration: '3 Weeks (6 Sessions)',
    category: 'Meditation',
    enrolled: 3100,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=800',
    description: 'Understand sound vibration as a tool for mind purification. Master proper bead chanting (Japa), rhythmic breathing, and focus techniques.',
    syllabus: [
      'Sacred Geometry of Sound Vibrations',
      'The Gayatri & Maha Mantra Precision Chanting',
      'Japa Mala Rules & Mind Wandering Solutions',
      'Group Kirtan & Sound Healing Sessions'
    ],
    instructor: 'Mataji Priya Devi',
  },
  {
    id: 'youth-ethics',
    title: 'Youth Ethics & Conscious Living',
    subtitle: 'Mindfulness, Karma & Values for Students & Young Professionals',
    level: 'Beginner',
    duration: '4 Weeks (8 Sessions)',
    category: 'Youth',
    enrolled: 980,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
    description: 'An interactive course tailored for students and young professionals navigating digital fatigue, career choices, relationships, and moral dilemmas.',
    syllabus: [
      'Understanding Karma & Cause-and-Effect',
      'Overcoming Digital Distraction & Building Focus',
      'Compassion (Jiva Daya) in Everyday Action',
      'Building Resilience Through Ancient Habits'
    ],
    instructor: 'Prof. Ananda Kumar & Guest Mentors',
  },
  {
    id: 'diploma-vedic',
    title: '6-Month Monastic Diploma in Vedantic Literature',
    subtitle: 'Comprehensive Scholar Track with Official Jivadaya Certification',
    level: 'Advanced Certificate',
    duration: '6 Months (24 Weeks)',
    category: 'Certificate',
    enrolled: 620,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
    description: 'Our flagship diploma program covering foundational texts, Sanskrit grammar, purport analysis, and public teaching skills.',
    syllabus: [
      'Module 1: Gita & Upanishad Canonical Foundations',
      'Module 2: Srimad Bhagavatam Narrative Theology',
      'Module 3: Comparative Philosophy & Logic (Nyaya)',
      'Module 4: Pedagogy & Public Wisdom Discourse'
    ],
    instructor: 'Jivadaya Monastic Faculty Council',
    featured: true,
  },
];

interface CoursesSectionProps {
  onOpenVedicAi?: () => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onOpenVedicAi }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const [enrollSuccess, setEnrollSuccess] = useState<string | null>(null);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');

  const categories = ['All', 'Gita Study', 'Sanskrit', 'Vedanta', 'Meditation', 'Youth', 'Certificate'];

  const filteredCourses = selectedCategory === 'All'
    ? COURSES_DATA
    : COURSES_DATA.filter(c => c.category === selectedCategory);

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse) return;
    playSingingBowlSound();
    setEnrolledCourses(prev => [...prev, selectedCourse.id]);
    setEnrollSuccess(selectedCourse.title);
  };

  return (
    <div className="py-24 bg-[#FFFDFB] text-stone-900 relative min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Hero Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-900 text-xs font-cinzel font-semibold tracking-widest uppercase shadow-sm"
          >
            <GraduationCap className="w-4 h-4 text-orange-600" />
            <span>Vedantic Education & Online Academy</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 tracking-tight"
          >
            Sacred Courses & <span className="text-orange-600">Wisdom Study</span>
          </motion.h1>

          <p className="font-cursive text-2xl sm:text-3xl text-[#E17726] pt-1">
            Learn Timeless Philosophy & Ancient Sanskrit Verses
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-stone-600 font-normal leading-relaxed"
          >
            Immerse yourself in authentic live and self-paced courses taught by seasoned monastic scholars, Indologists, and spiritual mentors. All introductory courses are offered free or by voluntary contribution.
          </motion.p>

          {/* AI Tutor Highlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-2"
          >
            <button
              onClick={() => {
                playPageTurnSound();
                if (onOpenVedicAi) onOpenVedicAi();
              }}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 text-white font-bold text-xs tracking-wider shadow-md hover:shadow-xl transition-all"
            >
              <Bot className="w-4 h-4 text-amber-200 animate-pulse" />
              <span>ASK VEDIC AI COURSE ASSISTANT</span>
              <Sparkles className="w-4 h-4 text-amber-200" />
            </button>
          </motion.div>
        </div>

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
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-lg hover:shadow-2xl hover:border-[#E17726] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-orange-600 text-white text-[10px] font-bold tracking-wider uppercase shadow">
                      {course.category}
                    </span>
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-stone-900/90 text-amber-200 text-[11px] font-semibold flex items-center space-x-1 border border-amber-300/30">
                      <Clock className="w-3 h-3 text-orange-400" />
                      <span>{course.duration}</span>
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs text-stone-500 font-medium mb-1">
                        <span>{course.level}</span>
                        <span className="text-orange-700 font-bold">★ {course.rating} ({course.enrolled} students)</span>
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-stone-900 group-hover:text-orange-600 transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-xs text-orange-700 font-semibold mt-1">
                        {course.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed font-normal line-clamp-3">
                      {course.description}
                    </p>

                    <div className="pt-2 text-[11px] text-stone-500 font-medium flex items-center space-x-2">
                      <Award className="w-4 h-4 text-orange-600 flex-shrink-0" />
                      <span>Instructor: {course.instructor}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-stone-100 mt-4 space-y-2">
                  <button
                    onClick={() => {
                      playPageTurnSound();
                      setSelectedCourse(course);
                      setEnrollSuccess(null);
                    }}
                    className={`w-full py-3 rounded-full font-bold text-xs tracking-wider uppercase transition-all shadow ${
                      isEnrolled
                        ? 'bg-emerald-700 text-white'
                        : 'bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white'
                    }`}
                  >
                    {isEnrolled ? '✓ Enrolled (Access Dashboard)' : 'VIEW SYLLABUS & ENROLL FREE'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Course Detail & Enrollment Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-[2000] bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white border border-amber-200 rounded-3xl p-8 text-stone-900 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-stone-900 hover:bg-stone-100"
              >
                <X className="w-6 h-6" />
              </button>

              {!enrollSuccess ? (
                <div className="space-y-6">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-[11px] font-bold uppercase tracking-wider">
                      {selectedCourse.category} • {selectedCourse.level}
                    </span>
                    <h2 className="font-serif text-3xl font-bold text-stone-900 mt-3">
                      {selectedCourse.title}
                    </h2>
                    <p className="text-xs text-orange-700 font-semibold mt-1">
                      {selectedCourse.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed font-normal">
                    {selectedCourse.description}
                  </p>

                  <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200 space-y-3">
                    <h4 className="font-serif text-sm font-bold text-stone-900 flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-orange-600" />
                      <span>Course Syllabus Breakdown</span>
                    </h4>
                    <ul className="space-y-2">
                      {selectedCourse.syllabus.map((item, i) => (
                        <li key={i} className="flex items-start space-x-2 text-xs text-stone-700">
                          <CheckCircle2 className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Enrollment Form */}
                  <form onSubmit={handleEnrollSubmit} className="space-y-4 pt-2 border-t border-stone-200">
                    <h4 className="font-serif text-sm font-bold text-stone-900">
                      Free Course Registration (No Fee Required)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">Student Full Name</label>
                        <input
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="e.g. Anand Kumar"
                          className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={studentEmail}
                          onChange={(e) => setStudentEmail(e.target.value)}
                          placeholder="e.g. anand@wisdom.org"
                          className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 text-white font-bold text-xs tracking-wider uppercase hover:shadow-xl transition-all"
                    >
                      CONFIRM ENROLLMENT & JOIN STUDENT DASHBOARD
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-stone-900">
                    Enrollment Confirmed!
                  </h3>
                  <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                    Welcome, <span className="font-bold text-stone-900">{studentName}</span>! You are now registered for <span className="font-bold text-orange-700">{enrollSuccess}</span>. Access links and lecture materials have been dispatched to {studentEmail}.
                  </p>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="px-8 py-3 rounded-full bg-stone-950 text-white font-bold text-xs uppercase"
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
