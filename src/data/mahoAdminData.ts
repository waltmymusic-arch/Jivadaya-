export interface MahoDashboardMetrics {
  lifetimeSales: number;
  salesGrowth: string;
  avgOrder: number;
  avgOrderSub: string;
  totalOrders: number;
  ordersSub: string;
  activeCustomers: number;
  customersSub: string;
}

export interface MahoChartPoint {
  label: string;
  orders: number;
  amount: number;
}

export interface MahoSearchTerm {
  query: string;
  count: number;
  results: number;
}

export interface MahoViewLeaderboard {
  id: string;
  title: string;
  price: number;
  views: number;
  uniqueVisitors: number;
  conversionRate: string;
}

export interface MahoNewCustomer {
  id: string;
  name: string;
  email: string;
  group: string;
  date: string;
  orders: number;
  status: string;
}

export interface MahoTopCustomer {
  id: string;
  name: string;
  email: string;
  orders: number;
  avgSpend: number;
  totalSpend: number;
}

export interface MahoDashboardDataSet {
  metrics: MahoDashboardMetrics;
  chartPoints: MahoChartPoint[];
  searches: MahoSearchTerm[];
  viewsLeaderboard: MahoViewLeaderboard[];
  newCustomers: MahoNewCustomer[];
  topCustomers: MahoTopCustomer[];
}

export const STORE_VIEW_MULTIPLIERS: Record<string, number> = {
  'All Store Views': 1.0,
  'Main Website': 0.84,
  'Main Store': 0.72,
  'English Store View': 0.58,
  'Hindi Store View': 0.42,
};

export const MAHO_DASHBOARD_DATA: Record<'24h' | '7d' | '1m' | 'ytd' | '2y', MahoDashboardDataSet> = {
  '24h': {
    metrics: {
      lifetimeSales: 4850,
      salesGrowth: '+12.4% vs yesterday',
      avgOrder: 68.20,
      avgOrderSub: 'Based on 42 transactions',
      totalOrders: 42,
      ordersSub: '4 pending dispatch today',
      activeCustomers: 76,
      customersSub: 'Active in last 24 hours',
    },
    chartPoints: [
      { label: '00:00', orders: 2, amount: 140 },
      { label: '03:00', orders: 1, amount: 65 },
      { label: '06:00', orders: 4, amount: 320 },
      { label: '09:00', orders: 8, amount: 740 },
      { label: '12:00', orders: 9, amount: 1180 },
      { label: '15:00', orders: 7, amount: 890 },
      { label: '18:00', orders: 6, amount: 795 },
      { label: '21:00', orders: 5, amount: 720 },
    ],
    searches: [
      { query: 'Bhagavad Gita As It Is', count: 42, results: 12 },
      { query: 'Science of Self-Realization', count: 28, results: 6 },
      { query: 'Jivadaya Compassion', count: 19, results: 8 },
      { query: 'Prabhupada Biography', count: 15, results: 4 },
      { query: 'Mantra Meditation beads', count: 12, results: 5 },
    ],
    viewsLeaderboard: [
      { id: 'v1', title: 'Bhagavad-gita As It Is (Deluxe Edition)', price: 18.0, views: 340, uniqueVisitors: 280, conversionRate: '12.4%' },
      { id: 'v2', title: 'The Science of Self-Realization', price: 15.0, views: 220, uniqueVisitors: 195, conversionRate: '10.8%' },
      { id: 'v3', title: 'Srimad-Bhagavatam 12 Canto Set', price: 350.0, views: 180, uniqueVisitors: 140, conversionRate: '4.2%' },
      { id: 'v4', title: 'Jivadaya: Compassion to All Living Beings', price: 12.0, views: 145, uniqueVisitors: 120, conversionRate: '9.6%' },
      { id: 'v5', title: 'Chaitanya Charitamrita 9 Vol Set', price: 240.0, views: 95, uniqueVisitors: 82, conversionRate: '5.1%' },
    ],
    newCustomers: [
      { id: 'nc-1', name: 'Aarav Patel', email: 'aarav.patel@gmail.com', group: 'General', date: 'Today, 09:14', orders: 1, status: 'Active' },
      { id: 'nc-2', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', group: 'Life Patron', date: 'Today, 11:20', orders: 1, status: 'Active' },
      { id: 'nc-3', name: 'Rohan Sharma', email: 'rohan.sharma@yahoo.co.in', group: 'General', date: 'Today, 14:05', orders: 2, status: 'Active' },
      { id: 'nc-4', name: 'Elena Rostova', email: 'elena.rostova@oxford.ac.uk', group: 'Wholesale', date: 'Today, 16:32', orders: 1, status: 'Active' },
    ],
    topCustomers: [
      { id: 'tc-1', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', orders: 6, avgSpend: 285.0, totalSpend: 1710.0 },
      { id: 'tc-2', name: 'Aarav Patel', email: 'aarav.patel@gmail.com', orders: 8, avgSpend: 95.0, totalSpend: 760.0 },
      { id: 'tc-3', name: 'Priya Sundaram', email: 'priya.s@outlook.com', orders: 5, avgSpend: 72.0, totalSpend: 360.0 },
      { id: 'tc-4', name: 'Michael Chang', email: 'm.chang@techcorp.io', orders: 4, avgSpend: 68.0, totalSpend: 272.0 },
    ],
  },

  '7d': {
    metrics: {
      lifetimeSales: 28450,
      salesGrowth: '+18.4% vs last week',
      avgOrder: 74.50,
      avgOrderSub: 'Based on 382 transactions',
      totalOrders: 382,
      ordersSub: '14 pending dispatch',
      activeCustomers: 490,
      customersSub: 'Active in last 7 days',
    },
    chartPoints: [
      { label: 'Mon', orders: 42, amount: 3450 },
      { label: 'Tue', orders: 58, amount: 4890 },
      { label: 'Wed', orders: 72, amount: 6120 },
      { label: 'Thu', orders: 65, amount: 5400 },
      { label: 'Fri', orders: 89, amount: 7850 },
      { label: 'Sat', orders: 110, amount: 9640 },
      { label: 'Sun', orders: 95, amount: 8200 },
    ],
    searches: [
      { query: 'Bhagavad Gita As It Is', count: 482, results: 12 },
      { query: 'Srimad Bhagavatam Canto 1', count: 320, results: 4 },
      { query: 'Science of Self-Realization', count: 245, results: 6 },
      { query: 'Prabhupada Biography', count: 189, results: 3 },
      { query: 'Karma and Reincarnation', count: 142, results: 8 },
      { query: 'Vedic Meditation Tales', count: 98, results: 5 },
    ],
    viewsLeaderboard: [
      { id: 'v1', title: 'Bhagavad-gita As It Is (Deluxe Edition)', price: 18.0, views: 2450, uniqueVisitors: 1980, conversionRate: '14.2%' },
      { id: 'v2', title: 'The Science of Self-Realization', price: 15.0, views: 1680, uniqueVisitors: 1390, conversionRate: '11.5%' },
      { id: 'v3', title: 'Srimad-Bhagavatam 12 Canto Set', price: 350.0, views: 1420, uniqueVisitors: 980, conversionRate: '5.8%' },
      { id: 'v4', title: 'Sri Isopanisad: Discovering the Absolute', price: 8.5, views: 980, uniqueVisitors: 840, conversionRate: '13.1%' },
      { id: 'v5', title: 'Chaitanya Charitamrita 9 Vol Set', price: 240.0, views: 760, uniqueVisitors: 610, conversionRate: '6.4%' },
    ],
    newCustomers: [
      { id: 'nc-1', name: 'Aarav Patel', email: 'aarav.patel@gmail.com', group: 'General', date: '3 days ago', orders: 3, status: 'Active' },
      { id: 'nc-2', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', group: 'Life Patron', date: '4 days ago', orders: 2, status: 'Active' },
      { id: 'nc-3', name: 'Priya Sundaram', email: 'priya.s@outlook.com', group: 'General', date: '5 days ago', orders: 4, status: 'Active' },
      { id: 'nc-4', name: 'Michael Chang', email: 'm.chang@techcorp.io', group: 'General', date: '6 days ago', orders: 1, status: 'Active' },
      { id: 'nc-5', name: 'Sunita Verma', email: 'sunita.verma@delhi.edu', group: 'Life Patron', date: '7 days ago', orders: 3, status: 'Active' },
    ],
    topCustomers: [
      { id: 'tc-1', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', orders: 12, avgSpend: 245.0, totalSpend: 2940.0 },
      { id: 'tc-2', name: 'Sunita Verma', email: 'sunita.verma@delhi.edu', orders: 9, avgSpend: 180.0, totalSpend: 1620.0 },
      { id: 'tc-3', name: 'Aarav Patel', email: 'aarav.patel@gmail.com', orders: 14, avgSpend: 88.0, totalSpend: 1232.0 },
      { id: 'tc-4', name: 'Priya Sundaram', email: 'priya.s@outlook.com', orders: 10, avgSpend: 75.0, totalSpend: 750.0 },
    ],
  },

  '1m': {
    metrics: {
      lifetimeSales: 124850,
      salesGrowth: '+22.6% vs last month',
      avgOrder: 82.40,
      avgOrderSub: 'Based on 1,515 transactions',
      totalOrders: 1515,
      ordersSub: '32 pending shipment',
      activeCustomers: 1820,
      customersSub: 'Global patrons and readers',
    },
    chartPoints: [
      { label: 'Week 1', orders: 340, amount: 27800 },
      { label: 'Week 2', orders: 395, amount: 32450 },
      { label: 'Week 3', orders: 420, amount: 34900 },
      { label: 'Week 4', orders: 360, amount: 29700 },
    ],
    searches: [
      { query: 'Bhagavad Gita As It Is', count: 1840, results: 12 },
      { query: 'Srimad Bhagavatam Full Set', count: 1240, results: 4 },
      { query: 'Chaitanya Charitamrita', count: 980, results: 5 },
      { query: 'Science of Self-Realization', count: 860, results: 6 },
      { query: 'Vedic Meditation Tales', count: 650, results: 8 },
      { query: 'Krishna Art Book', count: 480, results: 3 },
    ],
    viewsLeaderboard: [
      { id: 'v1', title: 'Bhagavad-gita As It Is (Deluxe Edition)', price: 18.0, views: 9820, uniqueVisitors: 7640, conversionRate: '15.1%' },
      { id: 'v2', title: 'The Science of Self-Realization', price: 15.0, views: 6450, uniqueVisitors: 5120, conversionRate: '12.8%' },
      { id: 'v3', title: 'Srimad-Bhagavatam 12 Canto Set', price: 350.0, views: 4980, uniqueVisitors: 3620, conversionRate: '6.7%' },
      { id: 'v4', title: 'Nectar of Devotion', price: 14.0, views: 3820, uniqueVisitors: 2940, conversionRate: '11.4%' },
      { id: 'v5', title: 'Chaitanya Charitamrita 9 Vol Set', price: 240.0, views: 3120, uniqueVisitors: 2410, conversionRate: '7.2%' },
    ],
    newCustomers: [
      { id: 'nc-1', name: 'Aarav Patel', email: 'aarav.patel@gmail.com', group: 'General', date: 'Aug 04, 2026', orders: 6, status: 'Active' },
      { id: 'nc-2', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', group: 'Life Patron', date: 'Aug 02, 2026', orders: 4, status: 'Active' },
      { id: 'nc-3', name: 'Priya Sundaram', email: 'priya.s@outlook.com', group: 'General', date: 'Jul 29, 2026', orders: 5, status: 'Active' },
      { id: 'nc-4', name: 'Vikram Malhotra', email: 'v.malhotra@mumbai.co.in', group: 'Wholesale', date: 'Jul 25, 2026', orders: 8, status: 'Active' },
      { id: 'nc-5', name: 'Radha Devi Dasi', email: 'radha.devi@mayapur.org', group: 'Life Patron', date: 'Jul 21, 2026', orders: 12, status: 'Active' },
    ],
    topCustomers: [
      { id: 'tc-1', name: 'Vikram Malhotra', email: 'v.malhotra@mumbai.co.in', orders: 24, avgSpend: 310.0, totalSpend: 7440.0 },
      { id: 'tc-2', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', orders: 18, avgSpend: 260.0, totalSpend: 4680.0 },
      { id: 'tc-3', name: 'Radha Devi Dasi', email: 'radha.devi@mayapur.org', orders: 28, avgSpend: 145.0, totalSpend: 4060.0 },
      { id: 'tc-4', name: 'Aarav Patel', email: 'aarav.patel@gmail.com', orders: 22, avgSpend: 92.0, totalSpend: 2024.0 },
    ],
  },

  'ytd': {
    metrics: {
      lifetimeSales: 842100,
      salesGrowth: '+31.2% vs previous year',
      avgOrder: 88.10,
      avgOrderSub: 'Based on 9,560 transactions',
      totalOrders: 9560,
      ordersSub: '98.8% fulfillment rate',
      activeCustomers: 7450,
      customersSub: 'Patrons worldwide',
    },
    chartPoints: [
      { label: 'Jan', orders: 780, amount: 68000 },
      { label: 'Feb', orders: 820, amount: 72400 },
      { label: 'Mar', orders: 910, amount: 80100 },
      { label: 'Apr', orders: 890, amount: 78500 },
      { label: 'May', orders: 940, amount: 83200 },
      { label: 'Jun', orders: 1020, amount: 89700 },
      { label: 'Jul', orders: 1050, amount: 92400 },
      { label: 'Aug', orders: 1180, amount: 104500 },
      { label: 'Sep', orders: 1010, amount: 88900 },
      { label: 'Oct', orders: 960, amount: 84400 },
    ],
    searches: [
      { query: 'Bhagavad Gita As It Is', count: 14200, results: 12 },
      { query: 'Srimad Bhagavatam Full Canto', count: 8900, results: 4 },
      { query: 'Science of Self-Realization', count: 6400, results: 6 },
      { query: 'Prabhupada Audio & Books', count: 4800, results: 16 },
      { query: 'Jivadaya Foundation', count: 3900, results: 8 },
      { query: 'Krishna Book Deluxe', count: 3200, results: 5 },
    ],
    viewsLeaderboard: [
      { id: 'v1', title: 'Bhagavad-gita As It Is (Deluxe Edition)', price: 18.0, views: 68400, uniqueVisitors: 54100, conversionRate: '16.4%' },
      { id: 'v2', title: 'Srimad-Bhagavatam 12 Canto Set', price: 350.0, views: 42100, uniqueVisitors: 31200, conversionRate: '7.8%' },
      { id: 'v3', title: 'The Science of Self-Realization', price: 15.0, views: 38900, uniqueVisitors: 29800, conversionRate: '13.9%' },
      { id: 'v4', title: 'Chaitanya Charitamrita 9 Vol Set', price: 240.0, views: 24500, uniqueVisitors: 18900, conversionRate: '8.1%' },
      { id: 'v5', title: 'Sri Isopanisad: Discovering the Absolute', price: 8.5, views: 19800, uniqueVisitors: 16400, conversionRate: '14.8%' },
    ],
    newCustomers: [
      { id: 'nc-1', name: 'Vikram Malhotra', email: 'v.malhotra@mumbai.co.in', group: 'Wholesale', date: 'Jan 15, 2026', orders: 42, status: 'Active' },
      { id: 'nc-2', name: 'Radha Devi Dasi', email: 'radha.devi@mayapur.org', group: 'Life Patron', date: 'Feb 10, 2026', orders: 58, status: 'Active' },
      { id: 'nc-3', name: 'Aarav Patel', email: 'aarav.patel@gmail.com', group: 'General', date: 'Mar 04, 2026', orders: 32, status: 'Active' },
      { id: 'nc-4', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', group: 'Life Patron', date: 'Apr 18, 2026', orders: 26, status: 'Active' },
    ],
    topCustomers: [
      { id: 'tc-1', name: 'Vikram Malhotra', email: 'v.malhotra@mumbai.co.in', orders: 52, avgSpend: 340.0, totalSpend: 17680.0 },
      { id: 'tc-2', name: 'Radha Devi Dasi', email: 'radha.devi@mayapur.org', orders: 64, avgSpend: 195.0, totalSpend: 12480.0 },
      { id: 'tc-3', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', orders: 34, avgSpend: 280.0, totalSpend: 9520.0 },
      { id: 'tc-4', name: 'Sunita Verma', email: 'sunita.verma@delhi.edu', orders: 28, avgSpend: 210.0, totalSpend: 5880.0 },
    ],
  },

  '2y': {
    metrics: {
      lifetimeSales: 1620000,
      salesGrowth: '+48.5% 2-year expansion',
      avgOrder: 86.50,
      avgOrderSub: 'Based on 18,740 transactions',
      totalOrders: 18740,
      ordersSub: 'Global distribution network',
      activeCustomers: 14200,
      customersSub: 'Readers in 50+ countries',
    },
    chartPoints: [
      { label: "Q1 '25", orders: 1890, amount: 162000 },
      { label: "Q2 '25", orders: 2140, amount: 185000 },
      { label: "Q3 '25", orders: 2380, amount: 206000 },
      { label: "Q4 '25", orders: 2820, amount: 244000 },
      { label: "Q1 '26", orders: 2210, amount: 191000 },
      { label: "Q2 '26", orders: 2450, amount: 212000 },
      { label: "Q3 '26", orders: 2680, amount: 232000 },
      { label: "Q4 '26", orders: 2170, amount: 188000 },
    ],
    searches: [
      { query: 'Bhagavad Gita As It Is', count: 28400, results: 12 },
      { query: 'Srimad Bhagavatam', count: 17800, results: 4 },
      { query: 'Vedic Philosophy', count: 13500, results: 18 },
      { query: 'Science of Self-Realization', count: 11900, results: 6 },
      { query: 'Jivadaya Compassion Outreach', count: 8400, results: 10 },
      { query: 'Prabhupada Full Library', count: 7200, results: 24 },
    ],
    viewsLeaderboard: [
      { id: 'v1', title: 'Bhagavad-gita As It Is (Deluxe Edition)', price: 18.0, views: 142000, uniqueVisitors: 112000, conversionRate: '17.1%' },
      { id: 'v2', title: 'Srimad-Bhagavatam 12 Canto Set', price: 350.0, views: 89000, uniqueVisitors: 68000, conversionRate: '8.4%' },
      { id: 'v3', title: 'The Science of Self-Realization', price: 15.0, views: 76000, uniqueVisitors: 61000, conversionRate: '14.5%' },
      { id: 'v4', title: 'Chaitanya Charitamrita 9 Vol Set', price: 240.0, views: 54000, uniqueVisitors: 41000, conversionRate: '8.9%' },
      { id: 'v5', title: 'Sri Isopanisad: Discovering the Absolute', price: 8.5, views: 42000, uniqueVisitors: 35000, conversionRate: '15.2%' },
    ],
    newCustomers: [
      { id: 'nc-1', name: 'Vikram Malhotra', email: 'v.malhotra@mumbai.co.in', group: 'Wholesale', date: 'Feb 2025', orders: 98, status: 'Active' },
      { id: 'nc-2', name: 'Radha Devi Dasi', email: 'radha.devi@mayapur.org', group: 'Life Patron', date: 'May 2025', orders: 124, status: 'Active' },
      { id: 'nc-3', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', group: 'Life Patron', date: 'Jul 2025', orders: 68, status: 'Active' },
      { id: 'nc-4', name: 'Aarav Patel', email: 'aarav.patel@gmail.com', group: 'General', date: 'Nov 2025', orders: 54, status: 'Active' },
    ],
    topCustomers: [
      { id: 'tc-1', name: 'Vikram Malhotra', email: 'v.malhotra@mumbai.co.in', orders: 112, avgSpend: 360.0, totalSpend: 40320.0 },
      { id: 'tc-2', name: 'Radha Devi Dasi', email: 'radha.devi@mayapur.org', orders: 148, avgSpend: 210.0, totalSpend: 31080.0 },
      { id: 'tc-3', name: 'Dr. Evelyn Vance', email: 'evelyn.vance@stanford.edu', orders: 74, avgSpend: 290.0, totalSpend: 21460.0 },
      { id: 'tc-4', name: 'Sunita Verma', email: 'sunita.verma@delhi.edu', orders: 62, avgSpend: 220.0, totalSpend: 13640.0 },
    ],
  },
};

// ============================================================================
// CUSTOMERS MANAGEMENT DATA
// ============================================================================
export interface MahoCustomer {
  id: string;
  name: string;
  email: string;
  group: 'General' | 'Wholesale' | 'Life Patron' | 'Student';
  phone: string;
  location: string;
  since: string;
  ordersCount: number;
  totalSpent: number;
  status: 'Active' | 'Pending';
}

export const INITIAL_MAHO_CUSTOMERS: MahoCustomer[] = [
  {
    id: 'CUST-1001',
    name: 'Aarav Patel',
    email: 'aarav.patel@gmail.com',
    group: 'General',
    phone: '+1 (408) 555-0192',
    location: 'San Jose, CA',
    since: '2026-01-14',
    ordersCount: 8,
    totalSpent: 480.0,
    status: 'Active',
  },
  {
    id: 'CUST-1002',
    name: 'Dr. Evelyn Vance',
    email: 'evelyn.vance@stanford.edu',
    group: 'Life Patron',
    phone: '+1 (650) 555-0144',
    location: 'Palo Alto, CA',
    since: '2025-11-20',
    ordersCount: 14,
    totalSpent: 2940.0,
    status: 'Active',
  },
  {
    id: 'CUST-1003',
    name: 'Priya Sundaram',
    email: 'priya.s@outlook.com',
    group: 'General',
    phone: '+1 (512) 555-0188',
    location: 'Austin, TX',
    since: '2026-02-08',
    ordersCount: 6,
    totalSpent: 385.0,
    status: 'Active',
  },
  {
    id: 'CUST-1004',
    name: 'Vikram Malhotra',
    email: 'v.malhotra@mumbai.co.in',
    group: 'Wholesale',
    phone: '+91 98200 12345',
    location: 'Mumbai, MH, India',
    since: '2025-08-12',
    ordersCount: 32,
    totalSpent: 9650.0,
    status: 'Active',
  },
  {
    id: 'CUST-1005',
    name: 'Radha Devi Dasi',
    email: 'radha.devi@mayapur.org',
    group: 'Life Patron',
    phone: '+91 94340 56789',
    location: 'Mayapur, WB, India',
    since: '2025-04-10',
    ordersCount: 45,
    totalSpent: 7820.0,
    status: 'Active',
  },
  {
    id: 'CUST-1006',
    name: 'Michael Chang',
    email: 'm.chang@techcorp.io',
    group: 'General',
    phone: '+1 (415) 555-0177',
    location: 'San Francisco, CA',
    since: '2026-03-22',
    ordersCount: 4,
    totalSpent: 245.0,
    status: 'Active',
  },
  {
    id: 'CUST-1007',
    name: 'Elena Rostova',
    email: 'elena.rostova@oxford.ac.uk',
    group: 'Wholesale',
    phone: '+44 20 7946 0912',
    location: 'Oxford, UK',
    since: '2025-10-05',
    ordersCount: 19,
    totalSpent: 4200.0,
    status: 'Active',
  },
  {
    id: 'CUST-1008',
    name: 'Sunita Verma',
    email: 'sunita.verma@delhi.edu',
    group: 'Life Patron',
    phone: '+91 98110 99887',
    location: 'New Delhi, India',
    since: '2025-12-01',
    ordersCount: 16,
    totalSpent: 3450.0,
    status: 'Active',
  },
];

export const MAHO_CUSTOMER_GROUPS = [
  { id: '0', code: 'NOT LOGGED IN', taxClass: 'Retail Customer', count: 4890 },
  { id: '1', code: 'General', taxClass: 'Retail Customer', count: 1420 },
  { id: '2', code: 'Wholesale', taxClass: 'Wholesale Customer', count: 85 },
  { id: '3', code: 'Life Patron', taxClass: 'Charitable / Exempt', count: 240 },
  { id: '4', code: 'Temple Library', taxClass: 'Educational / Exempt', count: 65 },
];

export const MAHO_ONLINE_CUSTOMERS = [
  { ip: '192.168.1.45', customer: 'Aarav Patel', url: '/books/bhagavad-gita-as-it-is', referrer: 'Google Search', lastActivity: '42s ago' },
  { ip: '104.28.19.82', customer: 'Guest (California, US)', url: '/cart', referrer: 'Direct Bookmark', lastActivity: '1m ago' },
  { ip: '157.240.22.35', customer: 'Dr. Evelyn Vance', url: '/checkout', referrer: 'Newsletter Link', lastActivity: '2m ago' },
  { ip: '49.36.128.91', customer: 'Guest (Mumbai, IN)', url: '/books/srimad-bhagavatam', referrer: 'Facebook / Meta', lastActivity: '3m ago' },
  { ip: '81.187.24.11', customer: 'Elena Rostova', url: '/books/chaitanya-charitamrita', referrer: 'Direct', lastActivity: '5m ago' },
];

// ============================================================================
// PROMOTIONS & COUPONS DATA
// ============================================================================
export interface MahoCoupon {
  id: string;
  name: string;
  code: string;
  discount: string;
  type: 'percent' | 'fixed' | 'shipping';
  amount: number;
  uses: number;
  maxUses: number | null;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Expired' | 'Paused';
}

export const INITIAL_MAHO_COUPONS: MahoCoupon[] = [
  {
    id: 'PR-101',
    name: 'Gita Jayanti Special 25% Off',
    code: 'GITA25',
    discount: '25%',
    type: 'percent',
    amount: 25,
    uses: 142,
    maxUses: 500,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    status: 'Active',
  },
  {
    id: 'PR-102',
    name: 'Vedic Wisdom Welcome 15%',
    code: 'VEDIC15',
    discount: '15%',
    type: 'percent',
    amount: 15,
    uses: 310,
    maxUses: 1000,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    status: 'Active',
  },
  {
    id: 'PR-103',
    name: 'Free Global Shipping on $50+',
    code: 'FREESHIP50',
    discount: 'Free Shipping',
    type: 'shipping',
    amount: 0,
    uses: 89,
    maxUses: 200,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    status: 'Active',
  },
  {
    id: 'PR-104',
    name: 'Balaram Purnima 10% Off',
    code: 'BALARAM10',
    discount: '10%',
    type: 'percent',
    amount: 10,
    uses: 45,
    maxUses: 100,
    startDate: '2026-07-01',
    endDate: '2026-09-30',
    status: 'Active',
  },
  {
    id: 'PR-105',
    name: 'Life Patron Dedicated 30% Off',
    code: 'PATRON30',
    discount: '30%',
    type: 'percent',
    amount: 30,
    uses: 24,
    maxUses: 50,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    status: 'Active',
  },
];

export const INITIAL_CATALOG_RULES = [
  { id: 'CR-01', name: 'Maha Big Books Multi-Buy 10%', category: 'Ancient Classics', discount: '10%', status: 'Active', priority: 1 },
  { id: 'CR-02', name: 'Student Vedic Philosophy Series 12%', category: 'Philosophy', discount: '12%', status: 'Active', priority: 2 },
  { id: 'CR-03', name: 'Youth & Children Spiritual Books 15%', category: 'Children & Youth', discount: '15%', status: 'Active', priority: 3 },
];

// ============================================================================
// NEWSLETTER DATA
// ============================================================================
export interface MahoSubscriber {
  id: string;
  email: string;
  type: 'Customer' | 'Guest';
  storeView: string;
  status: 'Subscribed' | 'Unsubscribed';
  subscribedDate: string;
}

export const INITIAL_MAHO_SUBSCRIBERS: MahoSubscriber[] = [
  { id: 'SUB-101', email: 'aarav.patel@gmail.com', type: 'Customer', storeView: 'English Store View', status: 'Subscribed', subscribedDate: '2026-01-14' },
  { id: 'SUB-102', email: 'evelyn.vance@stanford.edu', type: 'Customer', storeView: 'English Store View', status: 'Subscribed', subscribedDate: '2025-11-20' },
  { id: 'SUB-103', email: 'vedic.seeker@outlook.com', type: 'Guest', storeView: 'English Store View', status: 'Subscribed', subscribedDate: '2026-02-04' },
  { id: 'SUB-104', email: 'anand.krishna@yahoo.com', type: 'Guest', storeView: 'Hindi Store View', status: 'Subscribed', subscribedDate: '2026-03-11' },
  { id: 'SUB-105', email: 'maya.yoga@gmail.com', type: 'Guest', storeView: 'English Store View', status: 'Subscribed', subscribedDate: '2026-04-18' },
  { id: 'SUB-106', email: 'priya.s@outlook.com', type: 'Customer', storeView: 'English Store View', status: 'Subscribed', subscribedDate: '2026-05-02' },
  { id: 'SUB-107', email: 'vikram.joshi@healthnet.org', type: 'Customer', storeView: 'Hindi Store View', status: 'Subscribed', subscribedDate: '2026-06-19' },
  { id: 'SUB-108', email: 'former.patron@example.com', type: 'Guest', storeView: 'English Store View', status: 'Unsubscribed', subscribedDate: '2025-09-01' },
];

export const INITIAL_NEWSLETTER_TEMPLATES = [
  { id: 'TPL-01', name: 'Weekly Vedic Insights & Shloka', subject: 'Wisdom of the Bhagavad Gita: Verse of the Week', dateCreated: '2026-01-05' },
  { id: 'TPL-02', name: 'New Book Arrival Announcement', subject: 'Now Available: Illustrated Caitanya-Caritamrta Set', dateCreated: '2026-02-12' },
  { id: 'TPL-03', name: 'Monthly Jivadaya Compassion Bulletin', subject: 'Our Impact: 25,000 Sacred Books Distributed Worldwide', dateCreated: '2026-03-01' },
  { id: 'TPL-04', name: 'Ekadashi & Festival Dispatch', subject: 'Auspicious Ekadashi Contemplation and Special Offer', dateCreated: '2026-04-10' },
];

// ============================================================================
// CMS PAGES & BLOCKS DATA
// ============================================================================
export interface MahoCmsPage {
  id: string;
  title: string;
  urlKey: string;
  layout: string;
  status: 'Enabled' | 'Disabled';
  lastModified: string;
  content: string;
}

export const INITIAL_CMS_PAGES: MahoCmsPage[] = [
  {
    id: 'CMS-1',
    title: 'Home Page',
    urlKey: 'home',
    layout: '1 Column (Full Width)',
    status: 'Enabled',
    lastModified: '2026-08-04 14:22',
    content: 'Welcome to Jivadaya — Preserving timeless Vedic wisdom and distributing authentic classical spiritual literature worldwide.',
  },
  {
    id: 'CMS-2',
    title: 'About Jivadaya Mission',
    urlKey: 'about-us',
    layout: '2 Columns with Right Bar',
    status: 'Enabled',
    lastModified: '2026-07-28 10:15',
    content: 'Jivadaya is dedicated to unconditional spiritual compassion (jiva-daya) through literary distribution, philosophical workshops, and hunger relief.',
  },
  {
    id: 'CMS-3',
    title: 'Sacred Books & Philosophy Guide',
    urlKey: 'vedic-philosophy-guide',
    layout: '1 Column',
    status: 'Enabled',
    lastModified: '2026-07-15 09:30',
    content: 'An introduction to ancient Indian epistemology, karma, yoga, the soul (atma), and transcendence as illuminated by A.C. Bhaktivedanta Swami Prabhupada.',
  },
  {
    id: 'CMS-4',
    title: 'Privacy & Data Protection Policy',
    urlKey: 'privacy-policy',
    layout: '1 Column',
    status: 'Enabled',
    lastModified: '2026-06-10 18:45',
    content: 'We honor your privacy with absolute sanctity. All reader data is strictly encrypted and will never be sold, leased, or transferred to third-party commercial brokers.',
  },
  {
    id: 'CMS-5',
    title: 'Worldwide Shipping & Delivery Info',
    urlKey: 'shipping-info',
    layout: '1 Column',
    status: 'Enabled',
    lastModified: '2026-06-02 11:12',
    content: 'We deliver sacred literature to over 50 countries via carbon-neutral postal partners and international couriers.',
  },
  {
    id: 'CMS-6',
    title: 'Terms & Conditions of Service',
    urlKey: 'terms-and-conditions',
    layout: '1 Column',
    status: 'Enabled',
    lastModified: '2026-05-18 16:00',
    content: 'General terms governing online transactions, donation processing, and digital e-book downloads on the Jivadaya platform.',
  },
];

export const INITIAL_STATIC_BLOCKS = [
  { id: 'BLK-01', title: 'Hero Slider Banner', identifier: 'hero_slider_banner', status: 'Enabled', modified: '2026-08-01' },
  { id: 'BLK-02', title: 'Sacred Wisdom Quotes Carousel', identifier: 'sacred_quotes_carousel', status: 'Enabled', modified: '2026-07-20' },
  { id: 'BLK-03', title: 'Footer Patron & Community Links', identifier: 'footer_patron_links', status: 'Enabled', modified: '2026-07-12' },
  { id: 'BLK-04', title: 'Announcement Top Ticker', identifier: 'announcement_top_ticker', status: 'Enabled', modified: '2026-08-03' },
];

// ============================================================================
// SYSTEM & CACHE MANAGEMENT DATA
// ============================================================================
export interface MahoCacheType {
  code: string;
  name: string;
  description: string;
  status: 'ENABLED' | 'DISABLED';
  invalidated: boolean;
}

export const INITIAL_CACHE_TYPES: MahoCacheType[] = [
  { code: 'CONFIG', name: 'Configuration', description: 'System configuration and XML cache', status: 'ENABLED', invalidated: false },
  { code: 'LAYOUT_GENERAL', name: 'Layouts', description: 'Layout XML declaration cache', status: 'ENABLED', invalidated: false },
  { code: 'BLOCK_HTML', name: 'Blocks HTML Output', description: 'Page blocks and navigation HTML rendering', status: 'ENABLED', invalidated: false },
  { code: 'COLLECTIONS', name: 'Collections Data', description: 'Database collection query result cache', status: 'ENABLED', invalidated: false },
  { code: 'REFLECTION', name: 'Reflection Data', description: 'Dependency injection and reflection mappings', status: 'ENABLED', invalidated: false },
  { code: 'EAV', name: 'EAV Types and Attributes', description: 'Entity attribute values and catalog schema metadata', status: 'ENABLED', invalidated: false },
  { code: 'FPC', name: 'Full Page Cache', description: 'High-speed cached HTML responses for storefront', status: 'ENABLED', invalidated: false },
  { code: 'TRANSLATION', name: 'Translations', description: 'Multi-language CSV and dictionary cache', status: 'ENABLED', invalidated: false },
];

export const INITIAL_INDEXES = [
  { code: 'catalog_search', name: 'Catalog Search Index', status: 'Ready', lastUpdated: 'Just now' },
  { code: 'catalog_product_price', name: 'Product Prices Index', status: 'Ready', lastUpdated: '2 mins ago' },
  { code: 'cataloginventory_stock', name: 'Stock Inventory Status', status: 'Ready', lastUpdated: '5 mins ago' },
  { code: 'catalog_url', name: 'Catalog URL Rewrites', status: 'Ready', lastUpdated: '10 mins ago' },
  { code: 'customer_grid', name: 'Customer Grid Flat Table', status: 'Ready', lastUpdated: '12 mins ago' },
];

export const INITIAL_INVOICES = [
  { id: 'INV-2026-081', orderId: 'JIV-ORD-9021', date: '2026-08-04', billTo: 'Aarav Patel', amount: 72.50, status: 'Paid' },
  { id: 'INV-2026-082', orderId: 'JIV-ORD-9022', date: '2026-08-04', billTo: 'Dr. Evelyn Vance', amount: 350.00, status: 'Paid' },
  { id: 'INV-2026-083', orderId: 'JIV-ORD-9023', date: '2026-08-03', billTo: 'Priya Sundaram', amount: 36.00, status: 'Paid' },
  { id: 'INV-2026-084', orderId: 'JIV-ORD-9024', date: '2026-08-03', billTo: 'Michael Chang', amount: 8.50, status: 'Paid' },
];

export const INITIAL_SHIPMENTS = [
  { id: 'SHP-2026-101', orderId: 'JIV-ORD-9021', date: '2026-08-04', shipTo: 'Aarav Patel', carrier: 'FedEx Priority', tracking: 'FX-889410291US', status: 'In Transit' },
  { id: 'SHP-2026-102', orderId: 'JIV-ORD-9023', date: '2026-08-03', shipTo: 'Priya Sundaram', carrier: 'India Post Speed Post', tracking: 'IN-449120934', status: 'Delivered' },
  { id: 'SHP-2026-103', orderId: 'JIV-ORD-9024', date: '2026-08-03', shipTo: 'Michael Chang', carrier: 'DHL Express', tracking: 'DHL-992014881', status: 'Delivered' },
];

export const INITIAL_REVIEWS = [
  { id: 'REV-01', book: 'Bhagavad-gita As It Is', customer: 'Aarav Patel', rating: 5, date: '2026-08-02', text: 'This edition changed my understanding of life and spiritual duty. Prabhupada’s purports are sublime.', status: 'Approved' },
  { id: 'REV-02', book: 'Srimad-Bhagavatam 12 Canto Set', customer: 'Dr. Evelyn Vance', rating: 5, date: '2026-07-29', text: 'A monumental treasure of universal cosmology, ethics, and devotion. Beautiful binding and typography.', status: 'Approved' },
  { id: 'REV-03', book: 'The Science of Self-Realization', customer: 'Michael Chang', rating: 5, date: '2026-07-25', text: 'Clear, direct, and uncompromising logic. A must-read for any scientific or inquiring mind.', status: 'Approved' },
  { id: 'REV-04', book: 'Jivadaya: Compassion to All Living Beings', customer: 'Priya Sundaram', rating: 5, date: '2026-07-20', text: 'Deeply inspiring message about harmlessness, veganism, and our sacred connection to nature.', status: 'Approved' },
];
