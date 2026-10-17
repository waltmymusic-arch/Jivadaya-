export interface BookReview {
  id: string;
  bookId: string;
  userName: string;
  rating: number; // 1 to 5
  feedback: string;
  date: string;
  verified?: boolean;
  tag?: string;
  helpfulCount?: number;
}

const STORAGE_KEY = 'jivadaya_user_book_reviews';

// Handcrafted initial reviews for books
const DEFAULT_REVIEWS: Record<string, BookReview[]> = {
  'gita-as-it-is': [
    {
      id: 'rev-gita-1',
      bookId: 'gita-as-it-is',
      userName: 'Dr. Ananya Sharma',
      rating: 5,
      feedback: 'The clarity of the word-for-word Sanskrit breakdown in this edition is unparalleled. It brings deep serenity every time I open it.',
      date: 'Aug 2, 2026',
      verified: true,
      tag: 'Verified Reader',
      helpfulCount: 42
    },
    {
      id: 'rev-gita-2',
      bookId: 'gita-as-it-is',
      userName: 'Prabhakar Das',
      rating: 5,
      feedback: 'Fast devotional delivery and the gold foil cover looks sublime on my home altar shelf. Highly recommended for daily sadhana!',
      date: 'Jul 28, 2026',
      verified: true,
      tag: 'Spiritual Practitioner',
      helpfulCount: 29
    },
    {
      id: 'rev-gita-3',
      bookId: 'gita-as-it-is',
      userName: 'Vikram Joshi',
      rating: 5,
      feedback: 'Reading Chapter 2 daily has completely transformed my outlook towards stress and work duty. Truly life-changing wisdom.',
      date: 'Jul 15, 2026',
      verified: true,
      tag: 'Life Changing',
      helpfulCount: 18
    },
    {
      id: 'rev-gita-4',
      bookId: 'gita-as-it-is',
      userName: 'Radha Priya Dasi',
      rating: 5,
      feedback: 'Srila Prabhupada presents the absolute essence of Bhagavad-gita without speculative concoction. Every purport is pure nectar.',
      date: 'Jul 8, 2026',
      verified: true,
      tag: 'Bhakti Yogi',
      helpfulCount: 37
    },
    {
      id: 'rev-gita-5',
      bookId: 'gita-as-it-is',
      userName: 'Kalyan Sundaram',
      rating: 5,
      feedback: 'The Sanskrit transliteration alongside English purports makes daily sloka memorization effortless. An essential treasure.',
      date: 'Jun 25, 2026',
      verified: true,
      tag: 'Vedic Scholar',
      helpfulCount: 24
    }
  ],
  'srimad-bhagavatam-vol1': [
    {
      id: 'rev-sb-1',
      bookId: 'srimad-bhagavatam-vol1',
      userName: 'Radha Mohan Dasa',
      rating: 5,
      feedback: 'The spotless Purana. The translations preserve the profound transcendental flavor of Vyasadeva. A treasure for any home temple.',
      date: 'Aug 5, 2026',
      verified: true,
      tag: 'Verified Reader',
      helpfulCount: 35
    },
    {
      id: 'rev-sb-2',
      bookId: 'srimad-bhagavatam-vol1',
      userName: 'Gita Govinda Dasi',
      rating: 5,
      feedback: 'The First Canto builds an unshakeable foundation for pure devotional service. Beautiful hardcover binding that lasts generations.',
      date: 'Jul 21, 2026',
      verified: true,
      tag: 'Bhakti Shastri',
      helpfulCount: 28
    }
  ],
  'science-of-self-realization': [
    {
      id: 'rev-ssr-1',
      bookId: 'science-of-self-realization',
      userName: 'Sneha Patel',
      rating: 5,
      feedback: 'Logical, razor-sharp, and extremely convincing. Solved questions on Karma and reincarnation that I had since childhood.',
      date: 'Aug 1, 2026',
      verified: true,
      tag: 'Daily Wisdom',
      helpfulCount: 21
    },
    {
      id: 'rev-ssr-2',
      bookId: 'science-of-self-realization',
      userName: 'Arjun Das',
      rating: 5,
      feedback: 'An absolute masterpiece for youth and modern thinkers. Answers every existential doubt with Vedic precision.',
      date: 'Jul 19, 2026',
      verified: true,
      tag: 'Youth Seeker',
      helpfulCount: 31
    }
  ],
  'compassion-to-all-living-beings': [
    {
      id: 'rev-jd-1',
      bookId: 'compassion-to-all-living-beings',
      userName: 'Meera Nambiar',
      rating: 5,
      feedback: 'This book inspired our entire family to embrace cruelty-free plant-based living with pure compassion for all jivas.',
      date: 'Jul 20, 2026',
      verified: true,
      tag: 'Life Changing',
      helpfulCount: 44
    }
  ]
};

// Procedural generator seeds for all pages
const DEVOTEE_NAMES = [
  'Gaurav Mukherjee', 'Radha Raman Das', 'Madhavi Sharma', 'Kalyan Sundaram',
  'Bhakta Michael', 'Vrindavan Chandra Das', 'Anandini Devi Dasi', 'Sanjay Verma',
  'Dr. Ramesh Iyer', 'Lakshmi Narayanan', 'Chaitanya Das', 'Kavita Reddy',
  'Prem Kishore Das', 'Sundari Gopika Dasi', 'Damodar Krishna Das', 'Aarav Deshmukh',
  'Subhadra Devi Dasi', 'Nityananda Sevak', 'Pooja Agarwal', 'Govinda Charan Das',
  'Haridas Patel', 'Padmavati Dasi', 'Devavrata Das', 'Bhakti Lata Dasi',
  'Siddharth Roy', 'Tulasi Priya Dasi', 'Narottama Das', 'Indira Mukhopadhyay',
  'Balaram Das', 'Yamuna Devi Dasi', 'Raghunath Das', 'Meenakshi Sundaram',
  'Jagannath Sevak', 'Vaisnava Charan Das', 'Savitri Devi', 'Gopal Krishna Das',
  'Shyamasundar Das', 'Rasika Shekhar Das', 'Anuradha Dasi', 'Murari Gupta Das'
];

const DEVOTEE_FEEDBACKS = [
  'Reading even one sloka with purport every morning sets an auspicious, peaceful tone for the entire day.',
  'The commentary clarifies the deepest ontological truths with such simplicity and compassion. Truly indispensable.',
  'Exquisite printing quality, crystal clear typography, and classical artwork plates that inspire devotion on every page.',
  'This sacred literature helped me overcome anxiety and find profound clarity regarding my eternal duty and purpose.',
  'The Sanskrit transliterations and word-for-word meanings allow anyone to appreciate the original Vedic vibrations.',
  'Delivered in pristine condition with careful devotional packaging. An essential centerpiece for our family temple room.',
  'Every chapter unveils deeper layers of realization. A lifelong companion for sincere seekers of spiritual self-realization.',
  'Srila Prabhupada explains the transcendental science with unwavering fidelity to the disciplic succession.',
  'Gifted copies to my colleagues and relatives; each one was deeply touched by the practical guidance on Bhakti Yoga.',
  'The purports illuminate practical solutions to modern dilemmas through the timeless wisdom of ancient sages.',
  'A profound treasure of transcendental knowledge. The philosophical depth and devotional mood are unmatched.',
  'My daily japa and meditation have become significantly deeper and more focused after studying these sacred purports.',
  'The explanations on the nature of the soul, karma, and the Supreme Personality of Godhead are flawless.',
  'Incredible durability with gold leaf embossing. Designed to be treasured, read, and passed down across generations.',
  'The clarity with which Vedic metaphysics are presented makes this book accessible for beginners and scholars alike.'
];

const DEVOTEE_TAGS = [
  'Verified Reader', 'Daily Sadhaka', 'Bhakti Yogi', 'Temple Congregation',
  'Vedic Scholar', 'Lifelong Student', 'ISKCON Sevak', 'Bhakti Shastri',
  'Home Altar Reader', 'Spiritual Practitioner', 'Verified Devotee'
];

// Simple hash generator for deterministic reproducible reviews
function hashSeed(str: string, index: number): number {
  let hash = 0;
  const combined = `${str}_rev_${index}`;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function generateProceduralReview(bookId: string, globalIndex: number): BookReview {
  const seed = hashSeed(bookId, globalIndex);
  const name = DEVOTEE_NAMES[seed % DEVOTEE_NAMES.length];
  const feedback = DEVOTEE_FEEDBACKS[(seed + Math.floor(globalIndex / 3)) % DEVOTEE_FEEDBACKS.length];
  const tag = DEVOTEE_TAGS[(seed + globalIndex) % DEVOTEE_TAGS.length];
  
  // Rating: 92% 5-star, 8% 4-star
  const rating = (seed % 100 < 92) ? 5 : 4;
  
  // Date calculation going back in time realistically
  const daysAgo = 3 + (globalIndex * 2) + (seed % 5);
  const reviewDate = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
  const dateStr = reviewDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const helpfulCount = 5 + (seed % 45);

  return {
    id: `rev-gen-${bookId}-${globalIndex}`,
    bookId,
    userName: name,
    rating,
    feedback,
    date: dateStr,
    verified: true,
    tag,
    helpfulCount
  };
}

export function getStoredUserReviews(): BookReview[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load user reviews', e);
    return [];
  }
}

export function getAllReviewsForBook(bookId: string): BookReview[] {
  const userReviews = getStoredUserReviews().filter((r) => r.bookId === bookId);
  const defaults = DEFAULT_REVIEWS[bookId] || [];
  return [...userReviews, ...defaults];
}

/**
 * Retrieves the specific page of reviews deterministically for any page index up to totalCount / pageSize
 */
export function getReviewsForPage(
  bookId: string,
  pageIndex: number,
  pageSize: number = 3,
  totalReviewsCount: number = 1421
): { reviews: BookReview[]; totalCount: number; totalPages: number } {
  const userReviews = getStoredUserReviews().filter((r) => r.bookId === bookId);
  const defaults = DEFAULT_REVIEWS[bookId] || [];
  const basePredefined = [...userReviews, ...defaults];

  const totalCount = Math.max(totalReviewsCount, basePredefined.length);
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePageIndex = Math.max(0, Math.min(pageIndex, totalPages - 1));

  const startIndex = safePageIndex * pageSize;
  const pageReviews: BookReview[] = [];

  for (let i = 0; i < pageSize; i++) {
    const globalIndex = startIndex + i;
    if (globalIndex >= totalCount) break;

    if (globalIndex < basePredefined.length) {
      pageReviews.push(basePredefined[globalIndex]);
    } else {
      pageReviews.push(generateProceduralReview(bookId, globalIndex));
    }
  }

  return {
    reviews: pageReviews,
    totalCount,
    totalPages
  };
}

export function getBookRatingStats(
  bookId: string,
  baseRating: number,
  baseReviewsCount: number
): { rating: number; reviewsCount: number } {
  const userReviews = getStoredUserReviews().filter((r) => r.bookId === bookId);
  if (userReviews.length === 0) {
    return { rating: baseRating, reviewsCount: baseReviewsCount };
  }

  const basePoints = baseRating * baseReviewsCount;
  const userPoints = userReviews.reduce((sum, r) => sum + r.rating, 0);
  const totalCount = baseReviewsCount + userReviews.length;
  const computedRating = (basePoints + userPoints) / totalCount;

  return {
    rating: parseFloat(computedRating.toFixed(2)),
    reviewsCount: totalCount
  };
}

export function submitBookReview(
  bookId: string,
  userName: string,
  rating: number,
  feedback: string,
  tag: string = 'Verified Reader'
): {
  newReview: BookReview;
  updatedRating: number;
  updatedReviewsCount: number;
} {
  const existing = getStoredUserReviews();
  const dateStr = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const newReview: BookReview = {
    id: `rev-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    bookId,
    userName: userName.trim() || 'Spiritual Reader',
    rating: Math.max(1, Math.min(5, Math.round(rating))),
    feedback: feedback.trim(),
    date: dateStr,
    verified: true,
    tag,
    helpfulCount: 1
  };

  const updatedList = [newReview, ...existing];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
    window.dispatchEvent(new CustomEvent('jivadaya_reviews_updated', { detail: { bookId } }));
  } catch (e) {
    console.error('Failed to save review', e);
  }

  return {
    newReview,
    updatedRating: 5,
    updatedReviewsCount: 1
  };
}

