import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'mobile-library-drive',
    title: 'Jivadaya Mobile Wisdom Library',
    subtitle: 'Bringing Books to Remote & Underserved Communities',
    description: 'Our fleet of custom eco-friendly library vans travels across rural districts, schools, hospitals, and correctional facilities, offering free reading sessions and book lending.',
    icon: 'Truck',
    features: [
      'Climate-controlled mobile reading pod',
      'Multilingual audiobooks & digital tablets',
      'Free distribution of introductory books',
      'Interactive children storytelling sessions'
    ],
    actionLabel: 'Sponsor a Mobile Van Visit',
    modalType: 'mobile-library'
  },
  {
    id: 'free-book-donation',
    title: 'Institutional Book Sponsorships',
    subtitle: 'Gifting Sacred Knowledge to Libraries & Prisons',
    description: 'We donate complete hardcover sets of spiritual classics to public libraries, university philosophy departments, hospice centers, and prison reform programs.',
    icon: 'BookPlus',
    features: [
      'Set of 12 hardbound sacred classics',
      'Dedicated sponsor plaque inside cover',
      'Tax-exempt charitable documentation',
      'Impact report from receiving institution'
    ],
    actionLabel: 'Sponsor a Library Set',
    modalType: 'book-donation'
  },
  {
    id: 'free-spiritual-counseling',
    title: 'Peace & Soul Wisdom Counseling',
    subtitle: 'One-on-One Spiritual Guidance in Times of Need',
    description: 'Trained monastic mentors and senior scholars offer free, confidential one-on-one virtual or in-person sessions based on ancient Vedantic crisis wisdom.',
    icon: 'MessageCircleHeart',
    features: [
      '100% Free & Confidential',
      'Grief support & existential clarity',
      'Mantra meditation prescription',
      'Available in 8 international languages'
    ],
    actionLabel: 'Book a Guidance Session',
    modalType: 'free-counseling'
  },
  {
    id: 'manuscript-translation',
    title: 'Ancient Text Restoration & Translation',
    subtitle: 'Digitizing & Translating Rare Sanskrit Leaves',
    description: 'Collaborating with global Indologists to digitize fragile palm-leaf manuscripts and render accurate translations for modern seekers.',
    icon: 'FileText',
    features: [
      'High-resolution multispectral scanning',
      'Open-access digital archive',
      'Peer-reviewed scholarly translation',
      'Preservation in climate archives'
    ],
    actionLabel: 'Submit Manuscript / Support',
    modalType: 'translation-request'
  }
];
