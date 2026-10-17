import { ImpactRegion, ImpactStat } from '../types';

export const IMPACT_STATS: ImpactStat[] = [
  {
    label: 'Books Distributed Worldwide',
    value: 25000000,
    suffix: '+',
    description: 'Sacred volumes distributed across homes, libraries, and educational centers.',
    icon: 'Book'
  },
  {
    label: 'Wisdom & Sanctuary Centers',
    value: 150,
    suffix: '+',
    description: 'Permanent study circles, libraries, and meditation sanctuaries globally.',
    icon: 'Building2'
  },
  {
    label: 'Active Seva Volunteers',
    value: 12500,
    suffix: '+',
    description: 'Selfless souls dedicated to book distribution, food relief, and teaching.',
    icon: 'Users'
  },
  {
    label: 'Free Prasadam Meals Served',
    value: 18000000,
    suffix: '+',
    description: 'Pure vegetarian meals distributed to undernourished communities under Jiva Daya.',
    icon: 'Utensils'
  }
];

export const IMPACT_REGIONS: ImpactRegion[] = [
  {
    id: 'south-asia',
    regionName: 'South Asia & Himalayas',
    coordinates: { x: 72, y: 48 },
    booksDistributed: '1,450,000+',
    wisdomCenters: 78,
    activeVolunteers: 6800,
    flagEmoji: '🇮🇳',
    description: 'Operating 25 mobile library vans, daily food distribution in Rishikesh & Vrindavan, and school character education programs.'
  },
  {
    id: 'north-america',
    regionName: 'North America',
    coordinates: { x: 22, y: 35 },
    booksDistributed: '480,000+',
    wisdomCenters: 32,
    activeVolunteers: 2400,
    flagEmoji: '🇺🇸',
    description: 'University campus book clubs, prison inmate literature outreach in 14 state facilities, and urban vegan food relief.'
  },
  {
    id: 'europe',
    regionName: 'Europe & UK',
    coordinates: { x: 50, y: 30 },
    booksDistributed: '320,000+',
    wisdomCenters: 24,
    activeVolunteers: 1800,
    flagEmoji: '🇬🇧',
    description: 'Annual London Wisdom Expo, eco-sustainability retreats, and multi-language translation centers in Geneva and Berlin.'
  },
  {
    id: 'latin-america',
    regionName: 'Latin America',
    coordinates: { x: 30, y: 65 },
    booksDistributed: '150,000+',
    wisdomCenters: 12,
    activeVolunteers: 950,
    flagEmoji: '🇧🇷',
    description: 'Spanish & Portuguese Gita distribution, organic farming retreats in Sao Paulo and Mexico City.'
  },
  {
    id: 'africa-oceania',
    regionName: 'Africa & Australia',
    coordinates: { x: 58, y: 68 },
    booksDistributed: '100,000+',
    wisdomCenters: 10,
    activeVolunteers: 550,
    flagEmoji: '🇦🇺',
    description: 'Clean water and book packages for rural schools, youth mindfulness circles in Sydney and Durban.'
  }
];
