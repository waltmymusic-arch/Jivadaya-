export type BookSizeCategory = 'small' | 'medium' | 'big' | 'maha-big';

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  publisher?: string;
  category: 'Philosophy' | 'Karma & Yoga' | 'Meditation' | 'Children & Youth' | 'Compassion & Veganism' | 'Ancient Classics';
  coverColor: string; // CSS color or gradient
  coverImage?: string;
  images?: string[];
  price: number; // in USD
  rating: number;
  reviewsCount: number;
  pages: number;
  language: string;
  languages?: string[];
  availableLanguages?: string[];
  bookType?: BookSizeCategory;
  isbn: string;
  description: string;
  summary: string;
  excerpt: string[];
  featured?: boolean;
  bestseller?: boolean;
  outOfStock?: boolean;
  tags: string[];
  audioSampleUrl?: string;
  downloadablePdf?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  date: string; // ISO or readable
  time: string;
  location: string;
  city: string;
  country: string;
  type: 'Gathering' | 'Book Fair' | 'Retreat' | 'Discourse' | 'Youth Convention';
  speaker: string;
  description: string;
  capacity: number;
  registeredCount: number;
  isOnlineAvailable?: boolean;
  image?: string;
}

export interface JourneyStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  highlightStat: string;
  detailStory: string;
}

export interface ImpactStat {
  label: string;
  value: number;
  suffix: string;
  description: string;
  icon: string;
}

export interface ImpactRegion {
  id: string;
  regionName: string;
  coordinates: { x: number; y: number }; // Percentage for custom map
  booksDistributed: string;
  wisdomCenters: number;
  activeVolunteers: number;
  flagEmoji: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  avatarUrl?: string;
  verifiedReader?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  roleCategory: 'Spiritual Mentors' | 'Book Distribution Leaders' | 'Translators & Editors' | 'Digital & Tech Sevaks' | 'Volunteers & Coordinators';
  location: string;
  yearsOfService: string;
  bio: string;
  keyContributions: string[];
  quote: string;
  image: string;
  contactEmail?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    youtube?: string;
    github?: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  features: string[];
  actionLabel: string;
  modalType: 'mobile-library' | 'book-donation' | 'free-counseling' | 'translation-request';
}

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  summary: string;
  content: string[];
  image: string;
  tags: string[];
}

export interface CartItem {
  book: Book;
  quantity: number;
  dedicationName?: string;
  isGift?: boolean;
  selected?: boolean;
}

export interface DonorCertificate {
  donorName: string;
  amount: number;
  impactTier: string;
  date: string;
  certificateId: string;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  email: string;
  items: { title: string; quantity: number; price: number }[];
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentMethod: string;
  date: string;
  shippingAddress: string;
}

export interface DonationRecord {
  id: string;
  donorName: string;
  email: string;
  amount: number;
  type: 'One-Time' | 'Monthly' | 'Annual';
  purpose: string;
  date: string;
  isAnonymous: boolean;
  certificateId?: string;
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface VolunteerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  skills: string[];
  location: string;
  hoursContributed: number;
  status: 'Pending Approval' | 'Active' | 'On Leave' | 'Inactive';
  assignedEvent?: string;
  registeredDate: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Admin' | 'Editor' | 'Store Manager' | 'Volunteer Manager' | 'Read-only';
  status: 'Active' | 'Inactive';
  lastActive: string;
  avatarUrl?: string;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  module: string;
  timestamp: string;
  ipAddress: string;
  status: 'Success' | 'Warning' | 'Error';
}
