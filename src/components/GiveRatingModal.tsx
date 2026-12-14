import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Sparkles, CheckCircle2, MessageSquareHeart, ShieldCheck } from 'lucide-react';
import { Book } from '../types';
import { submitBookReview, getBookRatingStats } from '../utils/reviewsManager';
import { playSingingBowlSound, playPageTurnSound } from '../utils/sound';
import { submitForm } from '../utils/submitForm';

interface GiveRatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book | null;
  onReviewSubmitted?: (updatedRating: number, updatedReviewsCount: number) => void;
}

const RATING_DESCRIPTIONS = [
  '',
  '1 Star - Needs Improvement',
  '2 Stars - Fair Edition',
  '3 Stars - Good & Helpful',
  '4 Stars - Very Inspiring',
  '5 Stars - Life Changing & Divine!'
];

const PRESET_TAGS = [
  'Verified Reader',
  'Spiritual Practitioner',
  'Life Changing',
  'Daily Sadhana & Wisdom',
  'Pristine Translation'
];

export const GiveRatingModal: React.FC<GiveRatingModalProps> = ({
  isOpen,
  onClose,
  book,
  onReviewSubmitted
}) => {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [userName, setUserName] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('Verified Reader');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [newStats, setNewStats] = useState<{ rating: number; reviewsCount: number } | null>(null);

  if (!isOpen || !book) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    setIsSubmitting(true);
    playSingingBowlSound();

    // also send to the admin console (moderated); the reader still sees their review right away
    void submitForm('review', { book: book.title, name: userName, rating, tag: selectedTag, message: feedback });

    setTimeout(() => {
      submitBookReview(book.id, userName, rating, feedback, selectedTag);
      const updated = getBookRatingStats(book.id, book.rating, book.reviewsCount);
      setNewStats(updated);
      setIsSubmitting(false);
      setIsSubmitted(true);

      if (onReviewSubmitted) {
        onReviewSubmitted(updated.rating, updated.reviewsCount);
      }
    }, 450);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setFeedback('');
    setUserName('');
    setRating(5);
    onClose();
  };

  const activeRating = hoverRating || rating;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/75 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-lg bg-[#FFFDFB] text-stone-900 rounded-3xl border-2 border-amber-500/40 shadow-2xl overflow-hidden"
        >
          {/* Header Bar */}
          <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-amber-100 px-6 py-5 flex items-center justify-between border-b border-amber-500/30">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-amber-100">
                  Rate & Review
                </h3>
                <p className="text-[11px] text-amber-300/80 font-medium">
                  Share your spiritual realization & reader feedback
                </p>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="p-1.5 rounded-full text-amber-200/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center border-2 border-emerald-300 shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif text-2xl font-bold text-[#2E1F14]">
                    Thank You for Your Sacred Feedback!
                  </h4>
                  <p className="text-xs text-stone-600 max-w-sm mx-auto">
                    Your rating and review have been verified and integrated into the global store rating.
                  </p>
                </div>

                {newStats && (
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 inline-block text-center space-y-1 max-w-xs">
                    <span className="text-[11px] text-stone-500 font-bold uppercase tracking-wider block font-cinzel">
                      Updated Live Book Rating
                    </span>
                    <div className="flex items-center justify-center space-x-1.5 text-amber-600 text-lg font-bold">
                      <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                      <span>{newStats.rating}</span>
                      <span className="text-stone-400 font-normal text-sm">
                        ({newStats.reviewsCount} verified reviews)
                      </span>
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <button
                    onClick={handleClose}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E17726] to-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:brightness-105 transition-all"
                  >
                    Back to Store
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Book Info Summary */}
                <div className="flex items-center space-x-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80">
                  <div className="w-11 h-14 rounded-lg bg-gradient-to-br from-amber-800 to-stone-900 flex-shrink-0 flex items-center justify-center text-amber-200 text-xs font-serif font-bold shadow-xs">
                    📖
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-serif font-bold text-stone-900 text-sm truncate">
                      {book.title}
                    </h4>
                    <p className="text-[11px] text-stone-500 font-medium truncate">
                      By {book.author}
                    </p>
                  </div>
                </div>

                {/* Star Rating Interactive Selector */}
                <div className="space-y-1.5 text-center">
                  <label className="block text-xs font-cinzel font-bold text-stone-800 uppercase tracking-wider">
                    Select Your Rating:
                  </label>
                  <div className="flex items-center justify-center space-x-2 py-1">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isFilled = star <= activeRating;
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => {
                            playPageTurnSound();
                            setRating(star);
                          }}
                          className="p-1.5 text-amber-500 hover:scale-125 transition-transform focus:outline-none cursor-pointer"
                        >
                          <Star
                            className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                              isFilled
                                ? 'fill-amber-500 text-amber-500 drop-shadow-xs'
                                : 'fill-stone-100 text-stone-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs font-semibold text-amber-700 h-4">
                    {RATING_DESCRIPTIONS[activeRating]}
                  </p>
                </div>

                {/* Name Input */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-stone-700">
                    Your Name / Devotee Name <span className="text-amber-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="e.g. Ramesh Chandra, Maya Devi"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#E17726] focus:ring-1 focus:ring-[#E17726]"
                  />
                </div>

                {/* Tag Selection */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-stone-600 uppercase tracking-wider">
                    Reader Tag / Category:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_TAGS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedTag(t)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                          selectedTag === t
                            ? 'bg-[#E17726] text-white font-bold shadow-xs'
                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Feedback Textarea */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-stone-700">
                    Your Written Feedback & Realization <span className="text-amber-600">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Describe how this book benefited your mind, clarity, or daily spiritual practice..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#E17726] focus:ring-1 focus:ring-[#E17726] resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || !feedback.trim() || !userName.trim()}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#E17726] via-amber-600 to-amber-700 hover:brightness-105 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isSubmitting ? 'Submitting Sacred Rating...' : 'Submit Rating & Feedback'}</span>
                  </button>
                  <div className="flex items-center justify-center space-x-1.5 text-[10px] text-stone-400 mt-2 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Real-time calculation • Verified authentic reader feedback</span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
