import { Book } from '../types';
const gitaCoverArtwork = '/assets/images/gita_cover_fullbleed_1786379657871.jpg';
const gitaBbtCover = '/assets/images/bbt_gita_cover_1786379341665.jpg';
const gitaCoverArtworkAlt = '/assets/images/gita_cover_artwork_1786378955327.jpg';
const srimadBhagavatamCover = '/assets/images/srimad_bhagavatam_cover_1786877364274.jpg';
const scienceSelfRealizationCover = '/assets/images/science_self_realization_cover_1786877383118.jpg';
const jivadayaCompassionCover = '/assets/images/jivadaya_compassion_cover_1786877401628.jpg';
const jivadayaCompassionAlt = '/assets/images/jivadaya_compassion_1785915877374.jpg';
const mantraMeditationCover = '/assets/images/mantra_meditation_cover_1786877493494.jpg';
const childrenTalesCover = '/assets/images/children_wisdom_tales_cover_1786877566887.jpg';
const upanishadsLightCover = '/assets/images/upanishads_light_cover_1786877530328.jpg';
const nectarDevotionCover = '/assets/images/nectar_devotion_cover_1786877457921.jpg';
const sriIsopanisadCover = '/assets/images/sri_isopanisad_cover_1786877511725.jpg';
const krishnaBookCover = '/assets/images/krishna_book_cover_1786877418328.jpg';
const queenKuntiCover = '/assets/images/queen_kunti_cover_1786877624930.jpg';
const lordKapilaCover = '/assets/images/kapila_cover_1786877672631.jpg';
const lifeComesCover = '/assets/images/life_comes_cover_1786877688962.jpg';
const planetsCover = '/assets/images/planets_cover_1786877705567.jpg';
const higherTasteCover = '/assets/images/higher_taste_cookbook_cover_1786877547633.jpg';
const dhruvaPrahladaCover = '/assets/images/dhruva_cover_1786877724208.jpg';
const chaitanyaCover = '/assets/images/chaitanya_charitamrita_cover_1786877476641.jpg';
const naradaCover = '/assets/images/narada_cover_1786877739412.jpg';
const beyondDeathCover = '/assets/images/beyond_death_1786877757805.jpg';
const rajaVidyaCover = '/assets/images/raja_vidya_1786877775200.jpg';
const ecoDharmaCover = '/assets/images/eco_dharma_1786877786782.jpg';
const ramayanaCover = '/assets/images/ramayana_book_cover_1786877439811.jpg';
const upadesamritaCover = '/assets/images/upadesamrita_1786877801891.jpg';
const brahmaSamhitaCover = '/assets/images/brahma_samhita_cover_1786877588766.jpg';
const perfectionYogaCover = '/assets/images/perfection_yoga_cover_1786877606108.jpg';
const mukundaMalaCover = '/assets/images/mukunda_mala_1786877815036.jpg';
const jaivaDharmaCover = '/assets/images/jaiva_dharma_1786877826797.jpg';

// Shared High-Resolution Product Gallery Asset Views
const openManuscriptSanskrit = '/assets/images/open_manuscript_sanskrit_1786878321901.jpg';
const hardcoverGildedSpine = '/assets/images/hardcover_gilded_spine_1786878339901.jpg';
const interiorArtPlate = '/assets/images/interior_art_plate_1786878359383.jpg';
const prabhupadaReading = '/assets/images/prabhupada_reading_bhagavatam_1786376085234.jpg';
const prabhupadaDesk = '/assets/images/prabhupada_reading_desk_v2_1785922880748.jpg';
const sacredManuscriptsBg = '/assets/images/sacred_manuscripts_bg_1785921936542.jpg';

export const BOOKS_DATA: Book[] = [
  {
    id: 'gita-as-it-is',
    title: 'Bhagavad Gita As It Is',
    subtitle: 'The Eternal Song of Divine Wisdom',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    category: 'Ancient Classics',
    coverColor: 'from-amber-900 via-amber-800 to-amber-950',
    coverImage: gitaCoverArtwork,
    images: [
      gitaCoverArtwork,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      gitaBbtCover,
    ],
    price: 18.00,
    rating: 4.95,
    reviewsCount: 1420,
    pages: 924,
    language: 'English (with Sanskrit Text & Word-for-Word)',
    isbn: '978-0892131341',
    featured: true,
    bestseller: true,
    tags: ['Gita', 'Self-Realization', 'Sanskrit', 'Yoga', 'Karma'],
    description: 'The largest-selling edition of the Bhagavad Gita in the world. Complete with original Sanskrit text, Roman transliteration, word-for-word English equivalents, translation, and elaborate purports.',
    summary: 'The Bhagavad-gita is universally acknowledged as the jewel of India’s spiritual wisdom. Spoken by Lord Krishna to His intimate disciple Arjuna, the Gita’s 700 concise verses provide a definitive guide to the science of self-realization.',
    excerpt: [
      "Chapter 2, Verse 47: 'You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty.'",
      "Chapter 18, Verse 65: 'Always think of Me, become My devotee, worship Me and offer your homage unto Me. Thus you will come to Me without fail. I promise you this because you are My very dear friend.'",
      "Chapter 2, Verse 20: 'For the soul there is neither birth nor death at any time. He has not come into being, does not come into being, and will not come into being. He is unborn, eternal, ever-existing and primeval.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'srimad-bhagavatam-vol1',
    title: 'Srimad Bhagavatam - Canto 1',
    subtitle: 'The Creation of Cosmic Consciousness',
    author: 'Veda Vyasa / Translated with Purports',
    category: 'Ancient Classics',
    coverColor: 'from-amber-800 via-amber-900 to-amber-950',
    coverImage: srimadBhagavatamCover,
    images: [
      srimadBhagavatamCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 24.00,
    rating: 4.98,
    reviewsCount: 890,
    pages: 840,
    language: 'English',
    isbn: '978-0892132508',
    featured: true,
    bestseller: false,
    tags: ['Purana', 'Cosmology', 'Bhakti', 'Wisdom'],
    description: 'The ripe fruit of the tree of Vedic literature. Srimad-Bhagavatam describes the transcendental activities of the Supreme Person and His devotees with breathtaking philosophical depth.',
    summary: 'Known as the "Amala Purana" (spotless Purana), Srimad Bhagavatam presents the highest truth without any compromise of worldly motivation. It awakens the dormant love for God in every living entity.',
    excerpt: [
      "Canto 1, Chapter 2, Verse 6: 'The supreme occupation [dharma] for all humanity is that by which men can attain to loving devotional service unto the transcendent Lord. Such devotional service must be unmotivated and uninterrupted to completely satisfy the self.'",
      "Canto 1, Chapter 1, Verse 2: 'Completely rejecting all religious activities which are materially motivated, this Bhagavata Purana propounds the highest truth, which is understandable by those devotees who are fully pure in heart.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'science-of-self-realization',
    title: 'The Science of Self-Realization',
    subtitle: 'Modern Answers to Timeless Questions',
    author: 'Jivadaya Wisdom Editorial Board',
    category: 'Philosophy',
    coverColor: 'from-amber-900 via-yellow-900 to-amber-950',
    coverImage: scienceSelfRealizationCover,
    images: [
      scienceSelfRealizationCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaDesk,
    ],
    price: 12.00,
    rating: 4.88,
    reviewsCount: 650,
    pages: 360,
    language: 'English',
    isbn: '978-0892131013',
    featured: true,
    bestseller: true,
    tags: ['Mind', 'Meditation', 'Reincarnation', 'Karma'],
    description: 'A masterpiece of clarity and insight. Addresses the nature of consciousness, karma, reincarnation, the guru, and the ultimate purpose of human intelligence.',
    summary: 'Within these pages, ancient Vedic wisdom meets modern scientific enquiry. Discover how spiritual understanding provides the ultimate clarity on life, death, happiness, and peace.',
    excerpt: [
      "Section 1: 'Real education does not merely teach us how to earn money, but how to understand who we are beyond the temporary bodily designation.'",
      "Section 3: 'Just as a drop of ocean water possesses the same chemical quality as the vast ocean, the soul possesses the spiritual qualities of the Supreme, albeit in minute quantity.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'compassion-to-all-living-beings',
    title: 'Jiva Daya: Compassion to All Beings',
    subtitle: 'The Sacred Principle of Ahimsa & Universal Harmony',
    author: 'Jivadaya Humanitarian Foundation',
    category: 'Compassion & Veganism',
    coverColor: 'from-stone-800 via-amber-900 to-stone-900',
    coverImage: jivadayaCompassionCover,
    images: [
      jivadayaCompassionCover,
      jivadayaCompassionAlt,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
    ],
    price: 10.00,
    rating: 4.96,
    reviewsCount: 1120,
    pages: 240,
    language: 'English',
    isbn: '978-0912130022',
    featured: true,
    bestseller: true,
    tags: ['Ahimsa', 'Vegetarianism', 'Animal Welfare', 'Jiva Daya'],
    description: 'An inspiring thesis on why compassion toward animals and living entities is the fundamental baseline of true spiritual advancement.',
    summary: 'Jiva Daya translates to "Mercy to all living souls." This book explains the profound spiritual and karmic principles of harmlessness, plant-based living, and universal empathy.',
    excerpt: [
      "Chapter 1: 'To feel the pain of another as one's own is the beginning of God-consciousness. Every living creature—whether on two legs or four—is a child of the Divine Spirit.'",
      "Chapter 4: 'When the dinner table is free from violence, the human mind settles into natural serenity and meditative stillness.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'mindful-meditation-and-mantra',
    title: 'The Art of Sacred Sound & Mantra',
    subtitle: 'Transcendental Vibrations for Inner Calm',
    author: 'Swami Mukundananda Saraswati',
    category: 'Meditation',
    coverColor: 'from-amber-950 via-stone-800 to-neutral-900',
    coverImage: mantraMeditationCover,
    images: [
      mantraMeditationCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      sacredManuscriptsBg,
    ],
    price: 14.00,
    rating: 4.90,
    reviewsCount: 430,
    pages: 280,
    language: 'English',
    isbn: '978-0892131888',
    featured: false,
    bestseller: false,
    tags: ['Mantra', 'Sound Therapy', 'Peace', 'Japa'],
    description: 'Learn the ancient science of Japa Meditation—using sacred sound frequencies to clear anxiety, focus the restless mind, and connect with soul consciousness.',
    summary: 'Sound has the power to destroy or create. Sacred sound vibration (Mantra) cleanses the dust from the mirror of the mind, bringing instant clarity and tranquility.',
    excerpt: [
      "Chapter 2: 'The sound of the Maha Mantra acts as an acoustic medicine for the agitated intellect in this fast-paced age.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'tales-of-wisdom-for-children',
    title: 'Golden Tales of Wisdom for Children',
    subtitle: 'Illustrated Parables of Truth & Courage',
    author: 'Shrimati Radharani Dasi',
    category: 'Children & Youth',
    coverColor: 'from-amber-900 via-amber-700 to-amber-950',
    coverImage: childrenTalesCover,
    images: [
      childrenTalesCover,
      dhruvaPrahladaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
    ],
    price: 15.00,
    rating: 4.97,
    reviewsCount: 310,
    pages: 180,
    language: 'English (Illustrated)',
    isbn: '978-0892131999',
    featured: false,
    bestseller: true,
    tags: ['Youth', 'Parables', 'Morals', 'Illustrated'],
    description: 'Enchanting stories from ancient manuscripts illustrated with gold leaf artwork, instilling values of truthfulness, kindness, and love for nature.',
    summary: 'A treasury of stories featuring brave princes, wise animals, holy sages, and divine pastimes designed to nourish young hearts.',
    excerpt: [
      "Story 1: 'The Little Squirrel who moved pebble by pebble to help build the great bridge across the ocean... proving no act of love is ever small.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'light-of-the-upanishads',
    title: 'Light of the Upanishads',
    subtitle: 'Essence of Vedantic Wisdom',
    author: 'Dr. S. Radhakrishnan & Council',
    category: 'Philosophy',
    coverColor: 'from-neutral-900 via-amber-950 to-stone-900',
    coverImage: upanishadsLightCover,
    images: [
      upanishadsLightCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      sacredManuscriptsBg,
    ],
    price: 20.00,
    rating: 4.91,
    reviewsCount: 280,
    pages: 512,
    language: 'English',
    isbn: '978-0892131444',
    featured: false,
    bestseller: false,
    tags: ['Vedanta', 'Upanishads', 'Self-Knowledge'],
    description: 'Direct translations and commentaries on the principal 10 Upanishads, revealing the non-dual truth of Atman and Brahman.',
    summary: 'The Upanishads are the philosophical summits of the Vedas. This volume presents clear commentaries on Isha, Kena, Katha, and Prashna Upanishads.',
    excerpt: [
      "Isha Upanishad, Verse 1: 'Everything animate or inanimate that is within the universe is controlled and owned by the Supreme. One should therefore accept only those things necessary for himself, which are set aside as his quota, and should not accept other things, knowing well to whom they belong.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'nectar-of-devotion',
    title: 'The Nectar of Devotion',
    subtitle: 'The Complete Science of Bhakti Yoga',
    author: 'Srila Rupa Goswami / Purports by A.C. Bhaktivedanta Swami',
    category: 'Ancient Classics',
    coverColor: 'from-amber-950 via-red-950 to-stone-950',
    coverImage: nectarDevotionCover,
    images: [
      nectarDevotionCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 22.00,
    rating: 4.97,
    reviewsCount: 740,
    pages: 440,
    language: 'English',
    isbn: '978-0892131129',
    featured: true,
    bestseller: true,
    tags: ['Bhakti', 'Devotion', 'Yoga', 'Rasa'],
    description: 'A summary study of Srila Rupa Goswami’s Bhakti-rasamrta-sindhu, exploring the step-by-step evolution of divine love.',
    summary: 'Explains the 64 items of devotional service, purification of the senses, and the ultimate sweetness of pure unmotivated love of Godhead.',
    excerpt: [
      "Introduction: 'The pure devotional service of the Lord is so sublime that it instantly dispels all material miseries and bestows all-auspiciousness.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'sri-isopanisad',
    title: 'Sri Isopanisad',
    subtitle: 'Knowledge that Brings One Nearer to the Supreme',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    category: 'Ancient Classics',
    coverColor: 'from-yellow-950 via-amber-900 to-stone-900',
    coverImage: sriIsopanisadCover,
    images: [
      sriIsopanisadCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaDesk,
    ],
    price: 9.00,
    rating: 4.93,
    reviewsCount: 520,
    pages: 160,
    language: 'English (with Sanskrit)',
    isbn: '978-0892131550',
    featured: false,
    bestseller: true,
    tags: ['Upanishad', 'Sanskrit', 'Philosophy', 'Consciousness'],
    description: 'Eighteen essential mantras containing the condensed wisdom of all the four Vedas on universal proprietorship.',
    summary: 'Sri Isopanisad directs human society toward living in harmony with nature and divine law by understanding cosmic ownership.',
    excerpt: [
      "Invocation: 'The Personality of Godhead is perfect and complete, and because He is completely perfect, all emanations from Him are perfectly equipped as complete wholes.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'krishna-the-supreme-personality',
    title: 'Krishna: The Supreme Personality of Godhead',
    subtitle: 'The 10th Canto Narratives of Sri Vrindavan',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    category: 'Ancient Classics',
    coverColor: 'from-blue-950 via-indigo-950 to-stone-900',
    coverImage: krishnaBookCover,
    images: [
      krishnaBookCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 28.00,
    rating: 4.99,
    reviewsCount: 1350,
    pages: 760,
    language: 'English (Illustrated)',
    isbn: '978-0892131334',
    featured: true,
    bestseller: true,
    tags: ['Krishna', 'Vrindavan', 'Pastimes', 'Illustrated'],
    description: 'The monumental biography and pastimes of Sri Krishna, with 84 full-color archival oil paintings.',
    summary: 'A luminous and joyful narrative detailing the divine appearance, childhood pastimes, and philosophical teachings of Krishna in Dwarka and Vrindavana.',
    excerpt: [
      "Chapter 1: 'The Supreme Lord is the repository of all beauty, knowledge, strength, fame, wealth, and renunciation.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'teachings-of-queen-kunti',
    title: 'Teachings of Queen Kunti',
    subtitle: 'Prayers from the Core of the Heart',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    category: 'Philosophy',
    coverColor: 'from-amber-900 via-stone-800 to-amber-950',
    coverImage: queenKuntiCover,
    images: [
      queenKuntiCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaDesk,
    ],
    price: 13.00,
    rating: 4.92,
    reviewsCount: 380,
    pages: 220,
    language: 'English',
    isbn: '978-0892131666',
    featured: false,
    bestseller: false,
    tags: ['Prayers', 'Surrender', 'Women in Vedas', 'Bhakti'],
    description: 'Moving reflections and heartfelt prayers from the noble matriarch of the Pandavas during their greatest trials.',
    summary: 'Queen Kunti reveals why adversity can be the greatest teacher when it turns the heart toward spiritual sanctuary.',
    excerpt: [
      "Chapter 3: 'Let calamitous moments come again and again, for in those moments we remember You, and remembering You means crossing beyond birth and death.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'teachings-of-lord-kapila',
    title: 'Teachings of Lord Kapila',
    subtitle: 'The Authentic Sankhya Philosophy',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    category: 'Philosophy',
    coverColor: 'from-stone-900 via-amber-950 to-stone-950',
    coverImage: lordKapilaCover,
    images: [
      lordKapilaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 16.00,
    rating: 4.89,
    reviewsCount: 310,
    pages: 320,
    language: 'English',
    isbn: '978-0892131772',
    featured: false,
    bestseller: false,
    outOfStock: true,
    tags: ['Sankhya', 'Metaphysics', 'Mind', 'Yoga'],
    description: 'A rigorous exposition of Sankhya yoga — the systematic analysis of the 24 material elements and transcendence.',
    summary: 'Lord Kapila instructs His mother Devahuti on overcoming attachment to matter and awakening the spiritual intellect.',
    excerpt: [
      "Chapter 1: 'The mind is the cause of bondage and the mind is the cause of liberation. When fixed on matter, it binds; when fixed on transcendence, it frees.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'life-comes-from-life',
    title: 'Life Comes From Life',
    subtitle: 'Morning Walks on Science and Consciousness',
    author: 'Dr. T.D. Singh & Srila Prabhupada',
    category: 'Philosophy',
    coverColor: 'from-amber-950 via-yellow-950 to-stone-900',
    coverImage: lifeComesCover,
    images: [
      lifeComesCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaDesk,
    ],
    price: 11.00,
    rating: 4.87,
    reviewsCount: 420,
    pages: 200,
    language: 'English',
    isbn: '978-0892131889',
    featured: false,
    bestseller: false,
    outOfStock: true,
    tags: ['Science', 'Consciousness', 'Evolution', 'Biology'],
    description: 'Critical dialogues challenging mechanistic theories of life and presenting the primacy of consciousness.',
    summary: 'A scientist and a spiritual master examine the origin of species, cellular intelligence, and the non-physical spark of life.',
    excerpt: [
      "Dialogue 4: 'Chemicals cannot produce emotions, purpose, or conscious observation. Life originates only from preexisting Life.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'easy-journey-to-other-planets',
    title: 'Easy Journey to Other Planets',
    subtitle: 'Space Travel by Antimatter and Mystic Yoga',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    category: 'Meditation',
    coverColor: 'from-indigo-950 via-slate-900 to-amber-950',
    coverImage: planetsCover,
    images: [
      planetsCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      sacredManuscriptsBg,
    ],
    price: 8.00,
    rating: 4.86,
    reviewsCount: 390,
    pages: 110,
    language: 'English',
    isbn: '978-0892131902',
    featured: false,
    bestseller: false,
    tags: ['Cosmology', 'Space', 'Antimatter', 'Yoga'],
    description: 'An exploration of antimaterial worlds and how yogis transfer consciousness across cosmic dimensions without mechanical crafts.',
    summary: 'Vedic physics meets inner technology. Understand the eternal planets beyond the reach of material telescopes.',
    excerpt: [
      "Chapter 1: 'By mastering subtle prana and pure intention, the yogic traveler attains planets where time is nonexistent.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'ahimsa-the-higher-taste',
    title: 'The Higher Taste: Gourmet Vegetarian Cookbook',
    subtitle: '100+ Karma-Free Sacred Recipes & Philosophy',
    author: 'Jivadaya Culinary Guild',
    category: 'Compassion & Veganism',
    coverColor: 'from-amber-900 via-orange-950 to-stone-900',
    coverImage: higherTasteCover,
    images: [
      higherTasteCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      jivadayaCompassionAlt,
    ],
    price: 16.00,
    rating: 4.96,
    reviewsCount: 980,
    pages: 210,
    language: 'English (Color Photos)',
    isbn: '978-0892132015',
    featured: true,
    bestseller: true,
    tags: ['Cookbook', 'Vegetarian', 'Prasadam', 'Ahimsa', 'Health'],
    description: 'Delicious plant-based culinary art infused with devotional mindfulness and non-violent food philosophy.',
    summary: 'Discover wholesome curries, artisanal breads, sacred sweetmeats, and drinks that nourish both body and consciousness.',
    excerpt: [
      "Foreword: 'Food prepared with gratitude and offered with love elevates the consciousness of all who partake in it.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'stories-of-dhruva-and-prahlada',
    title: 'Stories of Dhruva and Prahlada',
    subtitle: 'Steadfast Faith of Young Sages',
    author: 'Bhakti Kids International',
    category: 'Children & Youth',
    coverColor: 'from-amber-800 via-yellow-900 to-amber-950',
    coverImage: dhruvaPrahladaCover,
    images: [
      dhruvaPrahladaCover,
      childrenTalesCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
    ],
    price: 12.00,
    rating: 4.94,
    reviewsCount: 260,
    pages: 140,
    language: 'English (Illustrated)',
    isbn: '978-0892132107',
    featured: false,
    bestseller: false,
    tags: ['Children', 'Faith', 'Prahlada', 'Dhruva'],
    description: 'Full-color illustrated legends of young heroes who conquered fear and realized God through pure devotion.',
    summary: 'Inspires courage, moral integrity, and resilience in young readers through timeless epic storytelling.',
    excerpt: [
      "Story 2: 'Prahlada smiled with serene trust, for he knew that the Supreme Lord is present even in the smallest pillar.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'chaitanya-charitamrita-adi-lila',
    title: 'Sri Chaitanya Charitamrita - Adi Lila',
    subtitle: 'The Golden Avatar of Divine Love',
    author: 'Krishnadasa Kaviraja Goswami',
    category: 'Ancient Classics',
    coverColor: 'from-amber-950 via-yellow-950 to-stone-900',
    coverImage: chaitanyaCover,
    images: [
      chaitanyaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 32.00,
    rating: 4.99,
    reviewsCount: 610,
    pages: 820,
    language: 'English (with Bengali & Sanskrit)',
    isbn: '978-0892132220',
    featured: true,
    bestseller: false,
    tags: ['Chaitanya', 'Bhakti', 'Sanskrit', 'Bengali', 'Avatar'],
    description: 'The definitive spiritual biography of Sri Chaitanya Mahaprabhu, who inaugurated the universal chanting of the holy names.',
    summary: 'A theological pinnacle describing divine incarnation, devotional ecstasy, and social transformation in medieval India.',
    excerpt: [
      "Adi Lila 4.1: 'I offer my respectful obeisances unto the Supreme Lord Sri Chaitanya, by whose mercy even a lame man can climb over mountains.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'narada-bhakti-sutra',
    title: 'Narada Bhakti Sutra',
    subtitle: 'Aphorisms on Supreme Divine Love',
    author: 'Sage Narada / Commentary by Srila Prabhupada',
    category: 'Philosophy',
    coverColor: 'from-stone-900 via-amber-900 to-stone-950',
    coverImage: naradaCover,
    images: [
      naradaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaDesk,
    ],
    price: 14.00,
    rating: 4.95,
    reviewsCount: 340,
    pages: 260,
    language: 'English',
    isbn: '978-0892132336',
    featured: false,
    bestseller: false,
    tags: ['Narada', 'Sutras', 'Love of God', 'Philosophy'],
    description: '84 concise sutras unpacking the highest reaches of spiritual ecstasy and detachment from ephemeral pursuits.',
    summary: 'Sage Narada outlines the path of unconditional affection that transforms the heart into a fountain of joy.',
    excerpt: [
      "Sutra 2: 'That devotional service is in the nature of supreme love for the Personality of Godhead, and it is like nectar.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'beyond-birth-and-death',
    title: 'Beyond Birth and Death',
    subtitle: 'The Science of the Eternal Soul',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    category: 'Meditation',
    coverColor: 'from-amber-950 via-stone-900 to-amber-900',
    coverImage: beyondDeathCover,
    images: [
      beyondDeathCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaDesk,
    ],
    price: 7.00,
    rating: 4.88,
    reviewsCount: 510,
    pages: 96,
    language: 'English',
    isbn: '978-0892132442',
    featured: false,
    bestseller: true,
    tags: ['Soul', 'Death', 'Eternity', 'Meditation', 'Karma'],
    description: 'Clear answers on what happens at the moment of death, transmigration of the soul, and spiritual liberation.',
    summary: 'A pocket-sized powerhouse illuminating the indestructible nature of human consciousness beyond physical mortality.',
    excerpt: [
      "Chapter 2: 'Death is simply the shedding of an old garment. The conscious observer remains forever youthful and untarnished.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'peace-formula-and-raja-vidya',
    title: 'Raja Vidya: The King of Knowledge',
    subtitle: 'Secret Wisdom of the Bhagavad Gita',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    category: 'Ancient Classics',
    coverColor: 'from-amber-900 via-amber-950 to-stone-900',
    coverImage: rajaVidyaCover,
    images: [
      rajaVidyaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 10.00,
    rating: 4.91,
    reviewsCount: 470,
    pages: 160,
    language: 'English',
    isbn: '978-0892132558',
    featured: false,
    bestseller: false,
    tags: ['Raja Vidya', 'Gita', 'Self-Realization'],
    description: 'Deep dive into the 9th chapter of the Gita — the sovereign science and confidential truth of devotion.',
    summary: 'Reveals why pure spiritual knowledge is direct, joyful, everlasting, and the ultimate crown of all education.',
    excerpt: [
      "Chapter 1: 'This knowledge is the king of education, the most secret of all secrets. It is the purest knowledge, and because it gives direct perception of the self by realization, it is the perfection of religion.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'eco-dharma-sacred-earth',
    title: 'Eco-Dharma: Vedic Ecology & Animal Protection',
    subtitle: 'Ancient Environmental Wisdom for Modern Survival',
    author: 'Dr. Ranchor Prime & Jivadaya Council',
    category: 'Compassion & Veganism',
    coverColor: 'from-emerald-950 via-stone-900 to-amber-950',
    coverImage: ecoDharmaCover,
    images: [
      ecoDharmaCover,
      jivadayaCompassionAlt,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
    ],
    price: 15.00,
    rating: 4.93,
    reviewsCount: 390,
    pages: 250,
    language: 'English',
    isbn: '978-0892132664',
    featured: false,
    bestseller: false,
    tags: ['Ecology', 'Nature', 'Cow Protection', 'Ahimsa', 'Earth'],
    description: 'Synthesizes Vedic reverence for Mother Earth, sacred forests, and gentle creatures into actionable ecological action.',
    summary: 'A call for spiritual ecology rooted in seeing the divine presence within every tree, river, bird, and beast.',
    excerpt: [
      "Chapter 3: 'When we exploit the earth without gratitude, we invite imbalance. When we honor all beings as sacred kin, abundance naturally overflows.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'ramayana-illustrated-epic',
    title: 'The Illustrated Ramayana',
    subtitle: 'The Epic Tale of Duty, Honor, and Divine Love',
    author: 'Valmiki / Retold with Archival Miniatures',
    category: 'Children & Youth',
    coverColor: 'from-amber-950 via-red-950 to-amber-900',
    coverImage: ramayanaCover,
    images: [
      ramayanaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      sacredManuscriptsBg,
    ],
    price: 25.00,
    rating: 4.98,
    reviewsCount: 880,
    pages: 360,
    language: 'English (Illustrated)',
    isbn: '978-0892132770',
    featured: true,
    bestseller: true,
    tags: ['Ramayana', 'Rama', 'Hanuman', 'Epic', 'Illustrated'],
    description: 'The monumental tale of Lord Rama, Sita, and Hanuman with 60 magnificent traditional Rajasthani miniatures.',
    summary: 'An immortal classic of loyalty, righteousness, courage against darkness, and the power of true devotion.',
    excerpt: [
      "Ayodhya Kanda: 'Truth is the mother of all virtues, and in truth the entire cosmos rests.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'nectar-of-instruction',
    title: 'The Nectar of Instruction (Upadesamrita)',
    subtitle: 'Eleven Core Verses on Spiritual Discipline',
    author: 'Srila Rupa Goswami / Purports by Srila Prabhupada',
    category: 'Meditation',
    coverColor: 'from-amber-950 via-stone-900 to-yellow-950',
    coverImage: upadesamritaCover,
    images: [
      upadesamritaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 8.50,
    rating: 4.95,
    reviewsCount: 410,
    pages: 120,
    language: 'English (with Sanskrit)',
    isbn: '978-0892132887',
    featured: false,
    bestseller: false,
    tags: ['Mind', 'Discipline', 'Meditation', 'Upadesamrita'],
    description: 'Eleven concise instructions guiding the seeker in speech control, association with sages, and serene meditation.',
    summary: 'Essential manual for everyone striving to master the urge of speech, demands of the mind, and anger.',
    excerpt: [
      "Text 1: 'A sober person who can tolerate the urge to speak, the mind’s demands, the actions of anger, and the urges of the tongue, belly, and genitals is qualified to make disciples all over the world.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'sri-brahma-samhita',
    title: 'Sri Brahma Samhita (Fifth Chapter)',
    subtitle: 'Hymns of the Creator to the Supreme Primeval Lord',
    author: 'Lord Brahma / Purports by Bhaktisiddhanta Sarasvati',
    category: 'Ancient Classics',
    coverColor: 'from-yellow-950 via-amber-950 to-stone-950',
    coverImage: brahmaSamhitaCover,
    images: [
      brahmaSamhitaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 15.00,
    rating: 4.99,
    reviewsCount: 560,
    pages: 230,
    language: 'English (with Sanskrit)',
    isbn: '978-0892132993',
    featured: true,
    bestseller: false,
    tags: ['Brahma', 'Cosmology', 'Sanskrit', 'Govinda'],
    description: 'Found by Sri Chaitanya in South India, this ancient jewel reveals the metaphysical topography of Goloka Vrindavana.',
    summary: 'The songs of universal creator Brahma upon beholding the eternal form and kingdom of Govinda.',
    excerpt: [
      "Verse 1: 'Govindam adi-purusam tam aham bhajami — I worship Govinda, the primeval Lord, whose form is full of eternity, knowledge, and bliss.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'perfection-of-yoga',
    title: 'The Perfection of Yoga',
    subtitle: 'Beyond Physical Asanas to Inner Realization',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    category: 'Meditation',
    coverColor: 'from-stone-900 via-amber-950 to-stone-900',
    coverImage: perfectionYogaCover,
    images: [
      perfectionYogaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      sacredManuscriptsBg,
    ],
    price: 7.50,
    rating: 4.89,
    reviewsCount: 620,
    pages: 90,
    language: 'English',
    isbn: '978-0892133006',
    featured: false,
    bestseller: true,
    tags: ['Yoga', 'Ashtanga', 'Meditation', 'Pranayama'],
    description: 'Explains the genuine purpose of Ashtanga and Bhakti yoga as described by Krishna in the 6th chapter of the Gita.',
    summary: 'Focuses on steadying the wandering mind and experiencing constant spiritual connection during everyday activities.',
    excerpt: [
      "Chapter 4: 'For one who has conquered the mind, the mind is the best of friends; but for one who has failed to do so, his mind will remain the greatest enemy.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'mukunda-mala-stotra',
    title: 'Mukunda Mala Stotra: Prayers of King Kulasekhara',
    subtitle: 'Nectar of Royal Devotional Poetry',
    author: 'King Kulasekhara / Purports by Satsvarupa Dasa Goswami',
    category: 'Ancient Classics',
    coverColor: 'from-amber-900 via-yellow-900 to-stone-900',
    coverImage: mukundaMalaCover,
    images: [
      mukundaMalaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 12.00,
    rating: 4.93,
    reviewsCount: 290,
    pages: 180,
    language: 'English (with Sanskrit)',
    isbn: '978-0892133112',
    featured: false,
    bestseller: false,
    outOfStock: true,
    tags: ['Poetry', 'Stotra', 'Sanskrit', 'King Kulasekhara'],
    description: 'Lyrical Sanskrit prayers by an ancient South Indian king renouncing material grandeur for spiritual shelter.',
    summary: 'Profound devotional poems expressing complete absorption in the holy name of Mukunda.',
    excerpt: [
      "Verse 33: 'O mind, constantly remember the swan of your consciousness dwelling in the lotus feet of the Lord.'"
    ],
    downloadablePdf: true
  },
  {
    id: 'jaiva-dharma-vedic-soul',
    title: 'Jaiva Dharma: The Universal Religion of the Soul',
    subtitle: 'Comprehensive Dialogues on Absolute Truth',
    author: 'Srila Bhaktivinoda Thakura',
    category: 'Philosophy',
    coverColor: 'from-amber-950 via-stone-900 to-amber-900',
    coverImage: jaivaDharmaCover,
    images: [
      jaivaDharmaCover,
      openManuscriptSanskrit,
      interiorArtPlate,
      hardcoverGildedSpine,
      prabhupadaReading,
    ],
    price: 29.00,
    rating: 4.97,
    reviewsCount: 380,
    pages: 680,
    language: 'English',
    isbn: '978-0892133228',
    featured: true,
    bestseller: false,
    tags: ['Jaiva Dharma', 'Theology', 'Soul', 'Vedanta'],
    description: 'A masterwork setting forth the ontological truth of Sambandha, Abhidheya, and Prayojana in dramatic narrative form.',
    summary: 'Answers every fundamental question regarding the nature of the conditioned soul, free will, and transcendence.',
    excerpt: [
      "Chapter 1: 'The constitutional nature (dharma) of water is liquidity, of fire is heat, and of the living entity is unalloyed love of God.'"
    ],
    downloadablePdf: true
  }
];
