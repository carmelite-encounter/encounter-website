// Lists and copy that stay in code. Events, policies, members, groups,
// resources, contact and safeguarding are JSON files in src/content.

export const NAV = [
  { key: 'home', label: 'Home', href: '#/' },
  { key: 'events', label: 'Events', href: '#/events' },
  { key: 'carmelites', label: 'Carmelites', href: '#/carmelites' },
  { key: 'vocations', label: 'Vocations', href: '#/vocations' },
  { key: 'members', label: 'Members', href: '#/members' },
  { key: 'contact', label: 'Contact', href: '#/contact' },
];

// Keep in sync with the Events “Type” options in public/admin/config.yml.
export const EVENT_TYPES = ['Retreat', 'Festival', 'Pilgrimage', 'Living Flame Group', 'Talk/Course', 'Social'];

// Keep in sync with the Resources “Type” options in public/admin/config.yml.
export const RESOURCE_TYPES = ['Video series', 'Books', 'Articles', 'Downloads', 'Podcast', 'Magazine'];

// Keep in sync with the Members “Role” options in public/admin/config.yml.
export const ROLES = ['Friar', 'In formation', 'Secular Carmelite', 'Encounter team'];
// Keep in sync with the Members “House” options in public/admin/config.yml.
export const HOUSES = ['Boars Hill, Oxford', 'Kensington, London', 'Gerrards Cross', 'Ireland'];

// Keep in sync with the Policies “Category” options in public/admin/config.yml.
export const POLICY_CATEGORIES = ['Safeguarding', 'Codes of Conduct'];

export const SAINTS = [
  { name: 'St Teresa of Ávila', dates: '1515–1582', line: 'Reformer of Carmel and Doctor of the Church; prayer as friendship with God.' },
  { name: 'St John of the Cross', dates: '1542–1591', line: 'Co-founder of the Discalced friars, poet and Doctor of the Church.' },
  { name: 'St Thérèse of Lisieux', dates: '1873–1897', line: 'The Little Way of trust and love; Doctor of the Church.' },
  { name: 'St Elizabeth of the Trinity', dates: '1880–1906', line: 'A Carmelite of Dijon who lived in the presence of God within.' },
  { name: 'St Teresa Benedicta of the Cross', dates: '1891–1942', line: 'Edith Stein — philosopher, Carmelite and martyr; co-patroness of Europe.' },
];

export const PATHWAYS = [
  { key: 'friar', title: 'Discalced Carmelite friar', meta: 'Priest or brother', body: 'A life of prayer and fraternity, given in service of the Church.' },
  { key: 'nun', title: 'Discalced Carmelite nun', meta: 'Enclosed contemplative life', body: 'A hidden life of prayer at the heart of the Church.' },
  { key: 'ocds', title: 'Secular Carmelite (OCDS)', meta: 'Lay vocation', body: 'Living the Carmelite charism in the world — at home and at work.' },
  { key: 'other', title: 'Other vocations', meta: 'Priesthood, religious life, marriage', body: 'Every Christian is called. We’ll help you listen, wherever it leads.' },
];
export const STAGES = [
  { step: 'Contact & visits', time: '[Duration]', body: 'Conversations with the vocations director and time spent with the community.' },
  { step: 'Postulancy', time: '[Duration]', body: 'Living alongside the friars and beginning to learn the life from the inside.' },
  { step: 'Novitiate', time: '[Duration]', body: 'A year of prayer and formation in the Carmelite way of life.' },
  { step: 'First profession', time: '[Duration]', body: 'Simple vows of poverty, chastity and obedience.' },
  { step: 'Studies', time: '[Duration]', body: 'Philosophy and theology, alongside continued formation.' },
  { step: 'Solemn profession & ordination', time: '', body: 'A lifelong commitment — and, for some, ordination to the priesthood.' },
];
export const VOCATION_FAQS = [
  { q: 'How do I know if I have a vocation?', a: 'Few people are certain at the start. A desire for prayer, a pull towards community and a question that won’t go away are all worth talking about.' },
  { q: 'Do I need to be sure before I get in touch?', a: 'No. Getting in touch is part of discerning — it commits you to nothing.' },
  { q: 'Is there an age limit?', a: '[Placeholder — confirm guidance with the vocations director.]' },
  { q: 'What if I discover it isn’t my calling?', a: 'Then discernment has done its work. Many people leave with a deeper prayer life and a clearer sense of where God is leading.' },
  { q: 'Can I visit a community?', a: 'Yes. Come-and-see visits are a normal first step — see the events below.' },
];
export const STORIES = [
  { name: '[Name]', role: '[Student brother, Boars Hill]', quote: '[A pull quote from his testimony — one or two lines.]', body: '[Placeholder testimony. Where he was in life, what first drew him to Carmel, and what he would say to someone asking the same question now.]' },
  { name: '[Name]', role: '[Secular Carmelite, London]', quote: '[A pull quote from her testimony.]', body: '[Placeholder testimony on living the Carmelite charism in the world.]' },
];
export const VOCATION_PAGES = [
  { key: 'what', title: 'What a vocation is' },
  { key: 'stages', title: 'Stages of formation' },
  { key: 'stories', title: 'Stories' },
  { key: 'questions', title: 'Questions people ask' },
  { key: 'come-and-see', title: 'Come and see' },
  { key: 'resources', title: 'Resources' },
];

export default {
  NAV, EVENT_TYPES, RESOURCE_TYPES, ROLES, HOUSES, POLICY_CATEGORIES,
  SAINTS, PATHWAYS, STAGES, VOCATION_FAQS, STORIES, VOCATION_PAGES,
};
