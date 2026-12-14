/**
 * Admin portal configuration. Pure data (no server imports) so the same definitions drive
 * the server-side validation and the client-side forms and tables.
 */

export type Role = 'owner' | 'admin' | 'editor' | 'store_manager' | 'volunteer_manager' | 'viewer';
export type PermGroup = 'content' | 'community' | 'store' | 'system';

export const ROLE_LABELS: Record<Role, string> = {
  owner: 'Owner',
  admin: 'Administrator',
  editor: 'Editor',
  store_manager: 'Store manager',
  volunteer_manager: 'Community manager',
  viewer: 'Read-only',
};

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  owner: 'Full access, including users and settings.',
  admin: 'Everything except managing users.',
  editor: 'Website content and media.',
  store_manager: 'Books, orders, customers, coupons and media.',
  volunteer_manager: 'Inbox, subscribers, reviews and seva applications.',
  viewer: 'Can look but not change anything.',
};

/** What each role may do per permission group. */
const MATRIX: Record<Role, Partial<Record<PermGroup, 'read' | 'write'>>> = {
  owner: { content: 'write', community: 'write', store: 'write', system: 'write' },
  admin: { content: 'write', community: 'write', store: 'write', system: 'write' },
  editor: { content: 'write', community: 'read', store: 'read' },
  store_manager: { content: 'read', community: 'read', store: 'write' },
  volunteer_manager: { content: 'read', community: 'write', store: 'read' },
  viewer: { content: 'read', community: 'read', store: 'read' },
};

export function can(role: Role, group: PermGroup, action: 'read' | 'write'): boolean {
  const level = MATRIX[role]?.[group];
  if (!level) return false;
  return action === 'read' ? true : level === 'write';
}

export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'select'
  | 'boolean'
  | 'image'
  | 'tags'
  | 'checks'
  | 'lines'
  | 'date'
  | 'email'
  | 'tel'
  | 'url'
  | 'rows';

export interface RowColumn {
  key: string;
  label: string;
  type: 'text' | 'number';
  width?: string;
}

export interface Field {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  /** Choices come from the records of another collection (their title), e.g. 'categories'. */
  optionsFrom?: string;
  help?: string;
  placeholder?: string;
  /** Show next to the following field on one row. */
  half?: boolean;
  columns?: RowColumn[];
  section?: string;
  readOnly?: boolean;
  default?: unknown;
  min?: number;
  step?: number;
}

export interface StatusDef {
  value: string;
  label: string;
  tone: 'green' | 'amber' | 'red' | 'blue' | 'gray' | 'purple';
}

export interface CollectionConfig {
  key: string;
  label: string;
  singular: string;
  group: string; // sidebar group
  perm: PermGroup;
  icon: string;
  description: string;
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  /** Extra table columns (field keys). */
  columns: string[];
  fields: Field[];
  statuses?: StatusDef[];
  defaultStatus?: string;
  searchKeys: string[];
  /** Admin-managed order (up/down arrows). */
  sortable?: boolean;
  canCreate?: boolean;
  /** Field used for the secondary quick filter (tabs). */
  filterField?: string;
  /** Records this collection can be seeded from the existing website data. */
  seedable?: boolean;
  /** Refs like JD-1042 for human use. */
  refPrefix?: string;
}

const PUBLISH: StatusDef[] = [
  { value: 'published', label: 'Published', tone: 'green' },
  { value: 'draft', label: 'Draft', tone: 'gray' },
];

export const COLLECTIONS: CollectionConfig[] = [
  {
    key: 'team',
    label: 'Team',
    singular: 'team member',
    group: 'Content',
    perm: 'content',
    icon: 'Users',
    description: 'People shown on the website. The first 8 appear in "Meet our team" on the home page, in the order set here.',
    titleField: 'name',
    subtitleField: 'title',
    imageField: 'image',
    columns: ['roleCategory', 'location'],
    sortable: true,
    seedable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['name', 'title', 'location', 'roleCategory'],
    fields: [
      { key: 'name', label: 'Full name', type: 'text', required: true, section: 'Profile', half: true },
      { key: 'title', label: 'Role / title', type: 'text', required: true, half: true },
      {
        key: 'roleCategory',
        label: 'Category',
        type: 'select',
        half: true,
        options: [
          'Spiritual Mentors',
          'Book Distribution Leaders',
          'Translators & Editors',
          'Digital & Tech Sevaks',
          'Volunteers & Coordinators',
        ],
      },
      { key: 'location', label: 'Location', type: 'text', half: true },
      { key: 'yearsOfService', label: 'Years of service', type: 'text', half: true, placeholder: 'e.g. 12 years' },
      { key: 'contactEmail', label: 'Contact email', type: 'email', half: true },
      { key: 'image', label: 'Photo', type: 'image', section: 'Photo' },
      { key: 'bio', label: 'Biography', type: 'textarea', section: 'About' },
      { key: 'keyContributions', label: 'Key contributions', type: 'lines', help: 'One per line.' },
      { key: 'quote', label: 'Quote', type: 'textarea' },
    ],
  },
  {
    key: 'categories',
    label: 'Book categories',
    singular: 'category',
    group: 'Content',
    perm: 'content',
    icon: 'ScrollText',
    description: 'The category tabs in the shop, in the order set here. Books pick one of these.',
    titleField: 'name',
    columns: ['description'],
    sortable: true,
    seedable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['name'],
    fields: [
      { key: 'name', label: 'Category name', type: 'text', required: true, section: 'Category' },
      { key: 'description', label: 'Short description', type: 'textarea' },
    ],
  },
  {
    key: 'books',
    label: 'Books',
    singular: 'book',
    group: 'Content',
    perm: 'content',
    icon: 'BookOpen',
    description: 'The book catalog.',
    titleField: 'title',
    subtitleField: 'author',
    imageField: 'coverImage',
    columns: ['category', 'price', 'stock'],
    seedable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['title', 'author', 'isbn', 'category', 'publisher'],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true, section: 'General' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'author', label: 'Author', type: 'text', half: true, required: true },
      { key: 'publisher', label: 'Publisher', type: 'text', half: true },
      {
        key: 'category',
        label: 'Category',
        type: 'select',
        half: true,
        required: true,
        optionsFrom: 'categories',
        help: 'Add or rename categories under Book categories in the sidebar.',
      },
      { key: 'bookType', label: 'Size', type: 'select', half: true, options: ['small', 'medium', 'big', 'maha-big'], help: 'Leave empty to pick automatically from the page count.' },
      { key: 'language', label: 'Main language', type: 'text', half: true },
      {
        key: 'languages',
        label: 'Available editions',
        type: 'checks',
        options: ['english', 'hindi', 'sanskrit', 'tamil', 'bengali', 'gujarati', 'marathi', 'telugu'],
        help: 'Languages this book is available in. Used by the language filter in the shop.',
      },
      { key: 'isbn', label: 'ISBN', type: 'text', half: true },
      { key: 'pages', label: 'Pages', type: 'number', half: true, min: 0 },
      { key: 'price', label: 'Price (USD)', type: 'number', half: true, min: 0.01, step: 0.01, required: true, section: 'Price & stock' },
      { key: 'stock', label: 'Copies in stock', type: 'number', half: true, min: 0, default: 0 },
      { key: 'outOfStock', label: 'Mark as out of stock', type: 'boolean', half: true },
      { key: 'coverImage', label: 'Cover image', type: 'image', section: 'Media' },
      { key: 'images', label: 'More pictures', type: 'lines', help: 'Optional. One image address per line (copy it from the Media library).' },
      { key: 'audioSampleUrl', label: 'Audio sample URL', type: 'url' },
      { key: 'downloadablePdf', label: 'PDF available', type: 'boolean', half: true },
      { key: 'featured', label: 'Featured', type: 'boolean', half: true, section: 'Marketing' },
      { key: 'bestseller', label: 'Bestseller', type: 'boolean', half: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'description', label: 'Description', type: 'textarea', required: true, section: 'Content' },
      { key: 'summary', label: 'Summary', type: 'textarea' },
      { key: 'excerpt', label: 'Excerpt paragraphs', type: 'lines', help: 'One paragraph per line.' },
    ],
  },
  {
    key: 'events',
    label: 'Events',
    singular: 'event',
    group: 'Content',
    perm: 'content',
    icon: 'CalendarDays',
    description: 'Gatherings, retreats and programs.',
    titleField: 'title',
    subtitleField: 'location',
    imageField: 'image',
    columns: ['date', 'type', 'capacity'],
    seedable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['title', 'location', 'city', 'speaker'],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true, section: 'Event' },
      { key: 'date', label: 'Date', type: 'text', half: true, required: true, placeholder: 'e.g. 2026-12-14' },
      { key: 'time', label: 'Time', type: 'text', half: true, placeholder: 'e.g. 6:00 PM IST' },
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        half: true,
        options: ['Gathering', 'Book Fair', 'Retreat', 'Discourse', 'Youth Convention'],
      },
      { key: 'speaker', label: 'Speaker', type: 'text', half: true },
      { key: 'location', label: 'Venue', type: 'text', section: 'Place' },
      { key: 'city', label: 'City', type: 'text', half: true },
      { key: 'country', label: 'Country', type: 'text', half: true },
      { key: 'isOnlineAvailable', label: 'Also available online', type: 'boolean' },
      { key: 'capacity', label: 'Capacity', type: 'number', half: true, min: 0, section: 'Registration' },
      { key: 'registeredCount', label: 'Registered so far', type: 'number', half: true, min: 0 },
      { key: 'image', label: 'Image', type: 'image', section: 'Media' },
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
  },
  {
    key: 'news',
    label: 'Blog & news',
    singular: 'article',
    group: 'Content',
    perm: 'content',
    icon: 'Newspaper',
    description: 'Articles shown in the blog.',
    titleField: 'title',
    subtitleField: 'author',
    imageField: 'image',
    columns: ['category', 'date'],
    seedable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['title', 'author', 'category', 'summary'],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true, section: 'Article' },
      { key: 'category', label: 'Category', type: 'text', half: true },
      { key: 'author', label: 'Author', type: 'text', half: true },
      { key: 'date', label: 'Date', type: 'text', half: true, placeholder: 'e.g. 12 Nov 2026' },
      { key: 'readTime', label: 'Read time', type: 'text', half: true, placeholder: 'e.g. 5 min read' },
      { key: 'image', label: 'Cover image', type: 'image', section: 'Media' },
      { key: 'summary', label: 'Summary', type: 'textarea', required: true, section: 'Content' },
      { key: 'content', label: 'Body', type: 'lines', required: true, help: 'One paragraph per line.' },
      { key: 'tags', label: 'Tags', type: 'tags' },
    ],
  },
  {
    key: 'testimonials',
    label: 'Testimonials',
    singular: 'testimonial',
    group: 'Content',
    perm: 'content',
    icon: 'Quote',
    description: 'What readers and devotees say.',
    titleField: 'author',
    subtitleField: 'role',
    imageField: 'avatarUrl',
    columns: ['location'],
    sortable: true,
    seedable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['author', 'quote', 'location', 'role'],
    fields: [
      { key: 'author', label: 'Name', type: 'text', required: true, half: true, section: 'Testimonial' },
      { key: 'role', label: 'Role', type: 'text', half: true },
      { key: 'location', label: 'Location', type: 'text', half: true },
      { key: 'verifiedReader', label: 'Verified reader', type: 'boolean', half: true },
      { key: 'quote', label: 'Quote', type: 'textarea', required: true },
      { key: 'avatarUrl', label: 'Photo', type: 'image' },
    ],
  },
  {
    key: 'courses',
    label: 'Courses',
    singular: 'course',
    group: 'Content',
    perm: 'content',
    icon: 'GraduationCap',
    description: 'Learning programs people can enroll in.',
    titleField: 'title',
    subtitleField: 'instructor',
    imageField: 'image',
    columns: ['level', 'duration'],
    sortable: true,
    seedable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['title', 'instructor', 'category'],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true, section: 'Course' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'instructor', label: 'Instructor', type: 'text', half: true },
      { key: 'category', label: 'Category', type: 'text', half: true },
      { key: 'level', label: 'Level', type: 'select', half: true, options: ['Beginner', 'Intermediate', 'Advanced'] },
      { key: 'duration', label: 'Duration', type: 'text', half: true, placeholder: 'e.g. 6 weeks' },
      { key: 'featured', label: 'Featured', type: 'boolean' },
      { key: 'image', label: 'Image', type: 'image', section: 'Media' },
      { key: 'description', label: 'Description', type: 'textarea', section: 'Content' },
      { key: 'syllabus', label: 'Syllabus', type: 'lines', help: 'One topic per line.' },
    ],
  },
  {
    key: 'positions',
    label: 'Seva positions',
    singular: 'position',
    group: 'Content',
    perm: 'content',
    icon: 'HandHeart',
    description: 'Volunteer and team openings shown on Join Us.',
    titleField: 'title',
    subtitleField: 'department',
    columns: ['type', 'location', 'openPositions'],
    seedable: true,
    statuses: [
      { value: 'open', label: 'Open', tone: 'green' },
      { value: 'closed', label: 'Closed', tone: 'gray' },
    ],
    defaultStatus: 'open',
    searchKeys: ['title', 'department', 'location'],
    fields: [
      { key: 'title', label: 'Position', type: 'text', required: true, section: 'Position' },
      { key: 'department', label: 'Department', type: 'text', half: true },
      { key: 'type', label: 'Type', type: 'select', half: true, options: ['Volunteer', 'Part-time', 'Full-time', 'Remote'] },
      { key: 'location', label: 'Location', type: 'text', half: true },
      { key: 'openPositions', label: 'Open spots', type: 'number', half: true, min: 0 },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'skills', label: 'Skills', type: 'tags' },
    ],
  },
  {
    key: 'faqs',
    label: 'FAQs',
    singular: 'question',
    group: 'Content',
    perm: 'content',
    icon: 'HelpCircle',
    description: 'Questions and answers.',
    titleField: 'question',
    columns: ['group'],
    sortable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    filterField: 'group',
    searchKeys: ['question', 'answer'],
    fields: [
      { key: 'question', label: 'Question', type: 'text', required: true, section: 'FAQ' },
      { key: 'group', label: 'Group', type: 'select', options: ['General', 'Seva & donations', 'Shop', 'Events'], default: 'General' },
      { key: 'answer', label: 'Answer', type: 'textarea', required: true },
    ],
  },
  {
    key: 'services',
    label: 'Services',
    singular: 'service',
    group: 'Content',
    perm: 'content',
    icon: 'Sparkles',
    description: 'Seva services people can request.',
    titleField: 'title',
    subtitleField: 'subtitle',
    columns: ['modalType'],
    seedable: true,
    sortable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['title', 'subtitle', 'description'],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true, section: 'Service' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'icon', label: 'Icon name', type: 'text', half: true },
      {
        key: 'modalType',
        label: 'Request type',
        type: 'select',
        half: true,
        options: ['mobile-library', 'book-donation', 'free-counseling', 'translation-request'],
      },
      { key: 'actionLabel', label: 'Button label', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'features', label: 'Features', type: 'lines', help: 'One per line.' },
    ],
  },

  {
    key: 'offerings',
    label: 'Our Services page',
    singular: 'service card',
    group: 'Content',
    perm: 'content',
    icon: 'Sparkles',
    description: 'Cards shown on the Our Services page.',
    titleField: 'title',
    subtitleField: 'tag',
    imageField: 'img',
    columns: ['target'],
    seedable: true,
    sortable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['title', 'tag', 'desc'],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true, section: 'Service' },
      { key: 'tag', label: 'Tag', type: 'text', half: true, placeholder: 'e.g. Auspicious Seva' },
      {
        key: 'icon',
        label: 'Icon',
        type: 'select',
        half: true,
        options: ['BookOpen', 'Landmark', 'Car', 'Bus', 'CalendarHeart', 'GraduationCap', 'HeartHandshake', 'Sprout', 'Sparkles'],
      },
      { key: 'desc', label: 'Description', type: 'textarea' },
      { key: 'points', label: 'Highlights', type: 'lines', help: 'One per line.' },
      { key: 'img', label: 'Photo', type: 'image', section: 'Media' },
      { key: 'cta', label: 'Button label', type: 'text', half: true, section: 'Button' },
      {
        key: 'target',
        label: 'Button goes to',
        type: 'select',
        half: true,
        options: ['shop', 'bookings', 'events', 'courses', 'join-us', 'contact', 'about-us', 'blog'],
      },
    ],
  },
  {
    key: 'bookings',
    label: 'Booking cards',
    singular: 'booking card',
    group: 'Content',
    perm: 'content',
    icon: 'CalendarDays',
    description: 'The pūjā and seva cards on the Bookings page.',
    titleField: 'title',
    subtitleField: 'role',
    imageField: 'bgMediaUrl',
    columns: ['type', 'tags'],
    seedable: true,
    sortable: true,
    statuses: PUBLISH,
    defaultStatus: 'published',
    searchKeys: ['title', 'role', 'description'],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true, section: 'Booking' },
      { key: 'role', label: 'Subtitle', type: 'text' },
      { key: 'tags', label: 'Tags', type: 'text', half: true, placeholder: 'e.g. Online, Rs 501' },
      {
        key: 'type',
        label: 'Booking form',
        type: 'select',
        half: true,
        options: ['Puja', 'Bhagavatam', 'Sankirtan', 'Bus'],
        help: 'Puja opens the vehicle pūjā form; the others open the general booking request form.',
      },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'bgMediaUrl', label: 'Main photo', type: 'image', section: 'Media' },
      { key: 'image', label: 'Gallery photos', type: 'lines', help: 'One image URL per line.' },
    ],
  },
  /* ---------------- Community ---------------- */
  {
    key: 'submissions',
    label: 'Inbox',
    singular: 'message',
    group: 'Community',
    perm: 'community',
    icon: 'Inbox',
    description: 'Everything submitted through the website forms: contact, tickets, bookings, seva applications, enrollments and RSVPs.',
    titleField: 'name',
    subtitleField: 'subject',
    columns: ['type', 'email', 'phone'],
    canCreate: false,
    refPrefix: 'JD',
    filterField: 'type',
    statuses: [
      { value: 'new', label: 'New', tone: 'blue' },
      { value: 'in_progress', label: 'In progress', tone: 'amber' },
      { value: 'resolved', label: 'Resolved', tone: 'green' },
      { value: 'spam', label: 'Spam', tone: 'red' },
    ],
    defaultStatus: 'new',
    searchKeys: ['name', 'email', 'phone', 'subject', 'message', 'ref'],
    fields: [
      { key: 'ref', label: 'Reference', type: 'text', readOnly: true, half: true, section: 'Message' },
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        half: true,
        options: ['Contact', 'Support ticket', 'Booking', 'Seva application', 'Course enrollment', 'Event RSVP', 'Book order', 'Other'],
      },
      { key: 'name', label: 'Name', type: 'text', half: true },
      { key: 'email', label: 'Email', type: 'email', half: true },
      { key: 'phone', label: 'Phone', type: 'tel', half: true },
      { key: 'subject', label: 'Subject', type: 'text', half: true },
      { key: 'message', label: 'Message', type: 'textarea' },
      { key: 'details', label: 'Form details', type: 'textarea', readOnly: true, help: 'Everything else the visitor filled in.' },
      { key: 'notes', label: 'Internal notes', type: 'textarea', section: 'Follow-up', help: 'Only visible to admins.' },
    ],
  },
  {
    key: 'bookings',
    label: 'Bookings',
    singular: 'booking',
    group: 'Community',
    perm: 'community',
    icon: 'CalendarDays',
    description: 'Pūjā and service bookings made on the website (vehicle pūjā, Bhāgavatam sthāpanam and more). Confirm, reschedule or complete them here.',
    titleField: 'name',
    subtitleField: 'service',
    columns: ['service', 'preferredDate', 'phone'],
    canCreate: false,
    refPrefix: 'BK',
    filterField: 'service',
    statuses: [
      { value: 'new', label: 'New', tone: 'blue' },
      { value: 'confirmed', label: 'Confirmed', tone: 'green' },
      { value: 'completed', label: 'Completed', tone: 'purple' },
      { value: 'cancelled', label: 'Cancelled', tone: 'red' },
    ],
    defaultStatus: 'new',
    searchKeys: ['name', 'email', 'phone', 'service', 'ref', 'vehicleNumber'],
    fields: [
      { key: 'ref', label: 'Booking number', type: 'text', readOnly: true, half: true, section: 'Booking' },
      { key: 'service', label: 'Service', type: 'text', readOnly: true, half: true },
      { key: 'name', label: 'Name', type: 'text', readOnly: true, half: true },
      { key: 'phone', label: 'Phone', type: 'tel', readOnly: true, half: true },
      { key: 'email', label: 'Email', type: 'email', readOnly: true },
      { key: 'preferredDate', label: 'Preferred date', type: 'text', readOnly: true, half: true },
      { key: 'preferredTime', label: 'Preferred time', type: 'text', readOnly: true, half: true },
      { key: 'vehicleType', label: 'Vehicle type', type: 'text', readOnly: true, half: true },
      { key: 'vehicleNumber', label: 'Vehicle number / model', type: 'text', readOnly: true, half: true },
      { key: 'sthapanamMode', label: 'Mode', type: 'text', readOnly: true, half: true },
      { key: 'familyMembers', label: 'Family members', type: 'text', readOnly: true, half: true },
      { key: 'cityAddress', label: 'City / address', type: 'text', readOnly: true },
      { key: 'message', label: 'Special notes from visitor', type: 'textarea', readOnly: true },
      { key: 'confirmedDate', label: 'Confirmed date & time', type: 'text', section: 'Follow-up', placeholder: 'e.g. 14 Dec 2026, 9:00 AM' },
      { key: 'notes', label: 'Internal notes', type: 'textarea', help: 'Only visible to admins.' },
    ],
  },
  {
    key: 'subscribers',
    label: 'Subscribers',
    singular: 'subscriber',
    group: 'Community',
    perm: 'community',
    icon: 'Mail',
    description: 'Newsletter signups.',
    titleField: 'email',
    subtitleField: 'name',
    columns: ['source'],
    statuses: [
      { value: 'subscribed', label: 'Subscribed', tone: 'green' },
      { value: 'unsubscribed', label: 'Unsubscribed', tone: 'gray' },
    ],
    defaultStatus: 'subscribed',
    searchKeys: ['email', 'name'],
    fields: [
      { key: 'email', label: 'Email', type: 'email', required: true, section: 'Subscriber' },
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'source', label: 'Source', type: 'select', options: ['Footer', 'Contact page', 'Import', 'Manual'], default: 'Manual' },
    ],
  },
  {
    key: 'reviews',
    label: 'Reviews',
    singular: 'review',
    group: 'Community',
    perm: 'community',
    icon: 'Star',
    description: 'Reviews written by customers on the website. You can read, approve and reply, not write them.',
    canCreate: false,
    titleField: 'userName',
    subtitleField: 'book',
    columns: ['rating'],
    statuses: [
      { value: 'pending', label: 'Pending', tone: 'amber' },
      { value: 'approved', label: 'Approved', tone: 'green' },
      { value: 'rejected', label: 'Rejected', tone: 'red' },
    ],
    defaultStatus: 'pending',
    searchKeys: ['userName', 'book', 'feedback'],
    fields: [
      { key: 'book', label: 'Book', type: 'text', readOnly: true, half: true, section: 'Customer review' },
      { key: 'userName', label: 'Reviewer', type: 'text', readOnly: true, half: true },
      { key: 'rating', label: 'Rating (1-5)', type: 'number', readOnly: true, half: true },
      { key: 'tag', label: 'Tag', type: 'text', readOnly: true, half: true },
      { key: 'feedback', label: 'Feedback', type: 'textarea', readOnly: true },
      { key: 'reply', label: 'Your reply', type: 'textarea', section: 'Reply', help: 'Your answer to this customer. Saved with the review.' },
    ],
  },

  /* ---------------- Store ---------------- */
  {
    key: 'orders',
    label: 'Orders',
    singular: 'order',
    group: 'Store',
    perm: 'store',
    icon: 'ShoppingBag',
    description: 'Book orders. Payments are recorded by hand until a payment gateway is connected.',
    titleField: 'customerName',
    subtitleField: 'ref',
    columns: ['total', 'paymentStatus'],
    refPrefix: 'JVD',
    statuses: [
      { value: 'pending', label: 'Pending', tone: 'amber' },
      { value: 'processing', label: 'Processing', tone: 'blue' },
      { value: 'shipped', label: 'Shipped', tone: 'purple' },
      { value: 'delivered', label: 'Delivered', tone: 'green' },
      { value: 'cancelled', label: 'Cancelled', tone: 'red' },
    ],
    defaultStatus: 'pending',
    searchKeys: ['customerName', 'email', 'phone', 'ref', 'trackingNumber'],
    fields: [
      { key: 'ref', label: 'Order number', type: 'text', readOnly: true, half: true, section: 'Customer' },
      { key: 'customerName', label: 'Customer', type: 'text', required: true, half: true },
      { key: 'email', label: 'Email', type: 'email', half: true },
      { key: 'phone', label: 'Phone', type: 'tel', half: true },
      { key: 'shippingAddress', label: 'Shipping address', type: 'textarea' },
      {
        key: 'items',
        label: 'Items',
        type: 'rows',
        section: 'Items',
        columns: [
          { key: 'title', label: 'Book', type: 'text', width: '1fr' },
          { key: 'quantity', label: 'Qty', type: 'number', width: '72px' },
          { key: 'price', label: 'Price', type: 'number', width: '96px' },
        ],
      },
      { key: 'shipping', label: 'Shipping', type: 'number', half: true, min: 0, step: 0.01, default: 0 },
      { key: 'discount', label: 'Discount', type: 'number', half: true, min: 0, step: 0.01, default: 0 },
      { key: 'total', label: 'Total (auto)', type: 'number', readOnly: true, help: 'Items + shipping - discount, calculated when you save.' },
      {
        key: 'paymentMethod',
        label: 'Payment method',
        type: 'select',
        half: true,
        section: 'Payment & delivery',
        options: ['UPI', 'Card', 'Bank transfer', 'Cash on delivery', 'Other'],
      },
      { key: 'paymentStatus', label: 'Payment status', type: 'select', half: true, options: ['Unpaid', 'Paid', 'Refunded'], default: 'Unpaid' },
      { key: 'carrier', label: 'Carrier', type: 'text', half: true },
      { key: 'trackingNumber', label: 'Tracking number', type: 'text', half: true },
      { key: 'notes', label: 'Internal notes', type: 'textarea' },
    ],
  },
  {
    key: 'customers',
    label: 'Customers',
    singular: 'customer',
    group: 'Store',
    perm: 'store',
    icon: 'UserRound',
    description: 'People who ordered or registered.',
    titleField: 'name',
    subtitleField: 'email',
    columns: ['phone', 'group'],
    statuses: [
      { value: 'active', label: 'Active', tone: 'green' },
      { value: 'blocked', label: 'Blocked', tone: 'red' },
    ],
    defaultStatus: 'active',
    searchKeys: ['name', 'email', 'phone'],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true, half: true, section: 'Customer' },
      { key: 'email', label: 'Email', type: 'email', required: true, half: true },
      { key: 'phone', label: 'Phone', type: 'tel', half: true },
      { key: 'group', label: 'Group', type: 'select', half: true, options: ['General', 'Wholesale', 'Life patron', 'Student'], default: 'General' },
      { key: 'address', label: 'Address', type: 'textarea' },
      { key: 'notes', label: 'Notes', type: 'textarea' },
    ],
  },
  {
    key: 'coupons',
    label: 'Coupons',
    singular: 'coupon',
    group: 'Store',
    perm: 'store',
    icon: 'Ticket',
    description: 'Discount codes.',
    titleField: 'code',
    subtitleField: 'description',
    columns: ['type', 'amount', 'uses'],
    statuses: [
      { value: 'active', label: 'Active', tone: 'green' },
      { value: 'paused', label: 'Paused', tone: 'gray' },
    ],
    defaultStatus: 'active',
    searchKeys: ['code', 'description'],
    fields: [
      { key: 'code', label: 'Code', type: 'text', required: true, half: true, section: 'Coupon', help: 'Saved in capital letters.' },
      { key: 'type', label: 'Type', type: 'select', half: true, options: ['percent', 'fixed', 'free_shipping'], default: 'percent' },
      { key: 'amount', label: 'Amount', type: 'number', half: true, min: 0, step: 0.01 },
      { key: 'minOrder', label: 'Minimum order', type: 'number', half: true, min: 0 },
      { key: 'maxUses', label: 'Max uses', type: 'number', half: true, min: 0, help: '0 means unlimited.' },
      { key: 'uses', label: 'Times used', type: 'number', half: true, readOnly: true, default: 0 },
      { key: 'startDate', label: 'Starts', type: 'date', half: true },
      { key: 'endDate', label: 'Ends', type: 'date', half: true },
      { key: 'description', label: 'Description', type: 'text' },
    ],
  },
];

export const COLLECTION_MAP: Record<string, CollectionConfig> = Object.fromEntries(COLLECTIONS.map((c) => [c.key, c]));

/* ------------------------------------------------------------------ */
/* Site settings                                                       */
/* ------------------------------------------------------------------ */

export interface SettingsSection {
  key: string;
  title: string;
  description: string;
  fields: Field[];
}

export const SETTINGS_SECTIONS: SettingsSection[] = [
  {
    key: 'organization',
    title: 'Organization',
    description: 'Name and address shown across the website.',
    fields: [
      { key: 'name', label: 'Organization name', type: 'text', half: true, default: 'Jivadaya' },
      { key: 'tagline', label: 'Tagline', type: 'text', half: true },
      { key: 'address', label: 'Address', type: 'textarea' },
    ],
  },
  {
    key: 'contact',
    title: 'Contact details',
    description: 'One place for phone numbers and email addresses used on the Contact page, footer and forms.',
    fields: [
      { key: 'phone', label: 'Main phone', type: 'tel', half: true },
      { key: 'whatsapp', label: 'WhatsApp', type: 'tel', half: true },
      { key: 'supportEmail', label: 'Support email', type: 'email', half: true },
      { key: 'contactEmail', label: 'General email', type: 'email', half: true },
      { key: 'adminEmail', label: 'Seva / admin email', type: 'email', half: true },
      { key: 'mapsUrl', label: 'Google Maps link', type: 'url', half: true },
    ],
  },
  {
    key: 'social',
    title: 'Social links',
    description: 'Full profile addresses.',
    fields: [
      { key: 'instagram', label: 'Instagram', type: 'url', half: true },
      { key: 'youtube', label: 'YouTube', type: 'url', half: true },
      { key: 'facebook', label: 'Facebook', type: 'url', half: true },
      { key: 'twitter', label: 'X / Twitter', type: 'url', half: true },
    ],
  },
  {
    key: 'donations',
    title: 'Donations & receipts',
    description: 'Where donors are sent and what bank details are shown.',
    fields: [
      { key: 'donateUrl', label: 'Donate page address', type: 'url', default: 'https://donate.jivadaya.org/' },
      { key: 'upiId', label: 'UPI ID', type: 'text', half: true },
      { key: 'bankName', label: 'Bank', type: 'text', half: true },
      { key: 'accountName', label: 'Account name', type: 'text', half: true },
      { key: 'accountNumber', label: 'Account number', type: 'text', half: true },
      { key: 'ifsc', label: 'IFSC', type: 'text', half: true },
      { key: 'taxReceiptNote', label: '80G wording', type: 'textarea', help: 'Check this with your accountant before publishing.' },
    ],
  },
  {
    key: 'store',
    title: 'Store',
    description: 'Defaults used for orders.',
    fields: [
      { key: 'currency', label: 'Display currency', type: 'select', half: true, options: ['INR', 'USD', 'EUR', 'GBP'], default: 'INR' },
      { key: 'shippingFlat', label: 'Flat shipping', type: 'number', half: true, min: 0, step: 0.01 },
      { key: 'freeShippingAbove', label: 'Free shipping above', type: 'number', half: true, min: 0 },
      { key: 'taxPercent', label: 'Tax %', type: 'number', half: true, min: 0, step: 0.1 },
    ],
  },
  {
    key: 'seo',
    title: 'Search & sharing',
    description: 'Defaults for search engines and link previews.',
    fields: [
      { key: 'title', label: 'Site title', type: 'text', default: 'JIVADAYA - Spiritual Wisdom & Literature' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'ogImage', label: 'Share image', type: 'image' },
    ],
  },
];
