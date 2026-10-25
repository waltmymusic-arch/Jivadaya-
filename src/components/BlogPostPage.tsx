import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { NewsArticle } from '../types';
import { NEWS_DATA } from '../data/news';
import { getStoredNews } from '../utils/newsManager';
import { ArrowLeft, Clock, Calendar, User, Share2, Bookmark, Check, Sparkles, BookOpen, Heart, ArrowRight } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

interface BlogPostPageProps {
  article: NewsArticle;
  onBack: () => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  article,
  onBack,
  onSelectArticle,
}) => {
  const [copied, setCopied] = React.useState(false);
  const [isLiked, setIsLiked] = React.useState(false);
  const [likeCount, setLikeCount] = React.useState(108);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [article.id]);

  const handleShare = () => {
    playSingingBowlSound();
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleLike = () => {
    playSingingBowlSound();
    setIsLiked(!isLiked);
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const allArticles = typeof window !== 'undefined' ? getStoredNews() : NEWS_DATA;
  const otherArticles = allArticles.filter((a) => a.id !== article.id);

  return (
    <div className="min-h-screen bg-[#FFFDFB] text-stone-900 pt-28 sm:pt-32 pb-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#E17726]/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-[radial-gradient(#e17726_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.025] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Navigation & Breadcrumb */}
        <div className="flex items-center justify-between gap-4 pb-8">
          <button
            onClick={() => {
              playPageTurnSound();
              onBack();
            }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/90 border border-stone-200 shadow-xs hover:border-[#E17726] hover:bg-amber-50/50 text-[#2E1F14] text-xs sm:text-sm font-semibold transition-all group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#E17726] group-hover:-translate-x-1 transition-transform" />
            <span>Back to Insights</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleLike}
              className={`p-2 sm:px-3 sm:py-2 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
                isLiked
                  ? 'bg-rose-50 border-rose-300 text-rose-600 shadow-xs'
                  : 'bg-white/90 border-stone-200 text-stone-700 hover:border-rose-300 hover:text-rose-600'
              }`}
              title="Offer Devotional Appreciation"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span className="hidden sm:inline">{likeCount}</span>
            </button>

            <button
              onClick={handleShare}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-white/90 border border-stone-200 text-stone-700 hover:border-[#E17726] hover:text-[#E17726] text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-xs cursor-pointer"
              title="Share Essay Link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-[#E17726]" />}
              <span className="hidden sm:inline">{copied ? 'Link Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Article Header */}
        <article className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-[#E17726]/15 border border-[#E17726]/40 text-[#2E1F14] text-xs font-cinzel font-bold tracking-widest uppercase">
                {article.category}
              </span>
              <span className="text-xs text-stone-500 font-medium flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E17726]" />
                <span>{article.date}</span>
              </span>
              <span className="text-xs text-stone-500 font-medium flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-[#E17726]" />
                <span>{article.readTime}</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight leading-tight">
              {article.title}
            </h1>

            {/* Author Line */}
            <div className="flex items-center space-x-3 pt-2 pb-1 border-b border-stone-200/80">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#E17726] to-[#2E1F14] p-0.5 shadow-sm">
                <div className="w-full h-full rounded-full bg-[#FAF5EB] flex items-center justify-center text-[#2E1F14] font-serif font-bold text-sm">
                  {article.author.charAt(0)}
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-[#2E1F14]">Authored by {article.author}</p>
                <p className="text-xs text-stone-500 font-normal">Dedicated to the Mission of Transcendental Knowledge</p>
              </div>
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl overflow-hidden shadow-xl border border-stone-200/90 relative aspect-video sm:aspect-[21/9] bg-stone-100"
          >
            <img
              src={article.image}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Key Summary Highlight Quote Card */}
          <div className="p-6 rounded-2xl bg-[#FFF9F2] border-l-4 border-[#E17726] border-t border-r border-b border-amber-200/80 shadow-xs space-y-2">
            <h4 className="text-xs font-cinzel text-[#E17726] uppercase tracking-widest font-bold flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-[#E17726]" />
              <span>Core Insight</span>
            </h4>
            <p className="text-base sm:text-lg font-serif italic text-[#2E1F14] leading-relaxed">
              "{article.summary}"
            </p>
          </div>

          {/* Full Article Content */}
          <div className="space-y-6 pt-4 text-stone-800 text-base sm:text-lg font-light leading-relaxed font-sans">
            {article.content.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#E17726] first-letter:mr-2 first-letter:float-left text-stone-900" : ""}>
                {paragraph}
              </p>
            ))}

            {/* Sacred Purport Quote Banner */}
            <div className="my-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#2E1F14] via-[#3d291b] to-[#22160d] text-white shadow-xl border border-amber-400/30 space-y-3">
              <div className="flex items-center space-x-2 text-amber-300 text-xs font-cinzel tracking-widest uppercase font-bold">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>Timeless Vedic Perspective</span>
              </div>
              <p className="text-lg sm:text-xl font-serif italic text-amber-100/95 leading-relaxed">
                "Real compassion is not merely catering to the temporary clothes of the body, but awakening the eternal living entity to their true spiritual identity."
              </p>
              <p className="text-xs font-medium text-amber-300/80 uppercase tracking-wider">
                — Srila Prabhupada (Purport, Srimad-Bhagavatam 1.2.6)
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-stone-200 flex flex-wrap items-center gap-2">
            <span className="text-xs font-cinzel text-stone-500 font-bold uppercase mr-1">Topics:</span>
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1 rounded-full bg-amber-50 text-[#2E1F14] border border-amber-200/90 text-xs font-semibold shadow-xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>

        {/* Explore More Insights Carousel / Grid */}
        <div className="mt-20 pt-12 border-t border-stone-200 space-y-8">
          <div className="text-center space-y-1">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2E1F14]">
              Continue Exploring Insights
            </h3>
            <p className="font-cursive text-xl text-[#E17726]">
              More Stories from the Divine Path
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherArticles.slice(0, 3).map((other) => (
              <div
                key={other.id}
                onClick={() => {
                  playPageTurnSound();
                  onSelectArticle(other);
                }}
                className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm hover:shadow-lg hover:border-[#E17726] transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="aspect-video rounded-xl overflow-hidden bg-stone-100 relative">
                    <img
                      src={other.image}
                      alt={other.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/75 text-amber-300 text-[10px] font-cinzel font-bold uppercase">
                      {other.category}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-base text-[#2E1F14] group-hover:text-[#E17726] transition-colors line-clamp-2">
                    {other.title}
                  </h4>

                  <p className="text-xs text-stone-600 line-clamp-2 font-light">
                    {other.summary}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-[#E17726]">
                  <span>READ ESSAY</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
