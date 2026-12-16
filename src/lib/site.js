import contactSettings from '../content/settings/contact.json';
import safeguardingSettings from '../content/settings/safeguarding.json';
import {
  EVENT_TYPES,
  RESOURCE_TYPES,
  ROLES,
  HOUSES,
  POLICY_CATEGORIES,
  SAINTS,
  PATHWAYS,
  STAGES,
  VOCATION_FAQS,
  STORIES,
  VOCATION_PAGES,
} from '../../content/site-data.js';

const eventFiles = import.meta.glob('../content/events/*.json', { eager: true });
const policyFiles = import.meta.glob('../content/policies/*.json', { eager: true });
const memberFiles = import.meta.glob('../content/members/*.json', { eager: true });
const groupFiles = import.meta.glob('../content/groups/*.json', { eager: true });
const resourceFiles = import.meta.glob('../content/resources/*.json', { eager: true });

function idFrom(filePath) {
  return filePath.split(/[/\\]/).pop().replace(/\.json$/, '');
}

function load(files) {
  return Object.entries(files)
    .map(([filePath, mod]) => ({ ...(mod.default ?? mod), id: idFrom(filePath) }))
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}

export const CONTACT = contactSettings;
export const SAFEGUARDING = safeguardingSettings;
export const EVENTS = load(eventFiles).map(({ order, ...event }) => event);
export const POLICIES = load(policyFiles);
export const MEMBERS = load(memberFiles);
export const GROUPS = load(groupFiles);
export const RESOURCES = load(resourceFiles);

export {
  EVENT_TYPES,
  RESOURCE_TYPES,
  ROLES,
  HOUSES,
  POLICY_CATEGORIES,
  SAINTS,
  PATHWAYS,
  STAGES,
  VOCATION_FAQS,
  STORIES,
  VOCATION_PAGES,
};

export const NAV = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'carmelites', label: 'Carmelites', href: '/carmelites' },
  { key: 'events', label: 'Events', href: '/events' },
  { key: 'vocations', label: 'Vocations', href: '/vocations' },
  { key: 'members', label: 'Members', href: '/members' },
  { key: 'policies', label: 'Policies & Safeguarding', href: '/policies' },
];

export const INTERESTS = ['Events', 'Living Flame Groups', 'Vocations', 'Spiritual direction', 'Other'];

export const BANK = [
  { k: 'Account name', v: 'DISCALCED CARMELITES UK (Encounter)' },
  { k: 'Account number', v: '48500439' },
  { k: 'Sort code', v: '23-05-80' },
  { k: 'IBAN', v: 'GB69MYMB23058048500439' },
  { k: 'SWIFT BIC', v: 'MYMBGB2L' },
];

export const HELP_PATHS = [
  { title: 'Carmelites', body: 'The Order, its prayer, and where to find the houses.', href: '/carmelites' },
  { title: 'Events', body: 'Retreats, pilgrimages and Living Flame Groups.', href: '/events' },
  { title: 'Vocations', body: 'What a call can look like, and who to speak to.', href: '/vocations' },
  { title: 'Members', body: 'Friars, those in formation, and Secular Carmelites.', href: '/members' },
];

export const PILLARS = [
  { t: 'Prayer', b: 'Silent prayer each morning and evening, and the Divine Office through the day.' },
  { t: 'Community', b: 'Brothers who share life, meals and recreation together.' },
  { t: 'Study', b: 'Scripture, theology and the writings of our saints.' },
  { t: 'Service', b: 'Parishes, retreats, spiritual direction and outreach like Encounter.' },
];

export const DAY = [
  { when: 'Morning', t: 'Silent prayer & Lauds', b: 'Before any work, the brothers sit in silence. This is the charism itself: to be with God for his own sake. Lauds, the Church’s morning prayer, then sets the hours that follow inside the psalms.' },
  { when: 'Morning', t: 'Mass', b: 'The Eucharist is the centre, not one appointment among others. Friendship with God is fed here. The rest of the day comes out of this and returns to it.' },
  { when: 'Day', t: 'Work & ministry', b: 'Study, the parish, retreats, the work of the house. None of this is a break from prayer. It is the same friendship carried into what the brothers are given to do.' },
  { when: 'Midday', t: 'Midday prayer & lunch', b: 'The community gathers. Carmel is not a set of private lives. The Rule put an oratory in the midst of the cells, and the table belongs with it: those who pray alone also eat, and belong, together.' },
  { when: 'Evening', t: 'Silent prayer & Vespers', b: 'As the day draws in they return to the silence they began with. Vespers gathers the hours and hands them back.' },
  { when: 'Evening', t: 'Recreation', b: 'Conversation and laughter are part of the life. Community is how the charism stays human, not a lapse from it.' },
  { when: 'Night', t: 'Compline', b: 'Night prayer, then the great silence until morning. The house becomes again what the mountain was: a place to stand before God when everything else has gone still.' },
];

export const HOUSE_CARDS = [
  { name: 'Boars Hill, Oxford', body: 'Carmelite Priory, Chilswell Ln, Boars Hill, Cumnor, Oxford OX1 5HB', image: '/houses/boars-hill.jpg', alt: 'The priory and chapel at Boars Hill' },
  { name: 'Kensington, London', body: 'Church of Our Lady of Mount Carmel and St Simon Stock, W8 4BB.', image: '/houses/kensington.jpg', alt: 'The church of Our Lady of Mount Carmel and St Simon Stock in Kensington' },
  { name: 'Gerrards Cross', body: 'Austenwood Common, Chalfont St Peter, Gerrards Cross, Buckinghamshire, SL9 8RY', image: '/houses/gerrards-cross.webp', alt: 'The church at Gerrards Cross' },
  { name: 'Ireland', body: '[Houses of the Province in Ireland — to be added.] See ocd.ie.', image: '/houses/ireland.jpg', alt: 'A Carmelite house in Ireland' },
];

export const CARMELITE_NAV = [
  { id: 'story', label: 'Our story' },
  { id: 'charism', label: 'Our charism' },
  { id: 'live', label: 'How we live' },
  { id: 'houses', label: 'Our houses' },
  { id: 'deeper', label: 'Go deeper' },
];

/** An event is past once its end date (or start, if there is no end) has passed. Undated events stay upcoming unless marked past. */
export function isPast(event, now = new Date()) {
  const end = event.end || event.start;
  if (!end) return event.past === true;
  return new Date(`${end}T23:59:59`) < now;
}

export function upcomingEvents(now = new Date()) {
  return EVENTS.filter((event) => !isPast(event, now));
}

export function pastEvents(now = new Date()) {
  return EVENTS.filter((event) => isPast(event, now));
}

export function eventPlace(event) {
  if (event.online) return 'Online';
  return [event.venue, event.address].filter(Boolean).join(' · ');
}

export function eventWhere(event) {
  if (event.online) return 'Online';
  return [event.venue, event.address].filter(Boolean).join(', ');
}

export function eventCost(event) {
  if (!event.cost) return '';
  return event.cost === 'Free' ? 'Free' : `Cost: ${event.cost}`;
}

export function eventFacts(event) {
  return [
    event.dateLabel && { k: 'When', v: event.dateLabel },
    event.time && { k: 'Time', v: event.time },
    { k: 'Where', v: eventWhere(event) },
    event.cost && { k: 'Cost', v: event.cost },
    event.contact && { k: 'Contact', v: event.contact },
  ].filter(Boolean);
}

/** Turn prototype hash routes (#/events/id) into real paths. External and mailto links pass through. */
export function siteHref(href) {
  if (!href) return '#';
  if (href === '#/' || href === '#') return href === '#/' ? '/' : href;
  if (href.startsWith('#/')) {
    const rest = href.slice(2);
    return rest ? `/${rest}` : '/';
  }
  return href;
}

export function isExternal(href) {
  return /^https?:\/\//.test(href || '');
}

function sitePath(pathname) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  if (!base) return pathname || '/';
  if (pathname === base || pathname === `${base}/`) return '/';
  if (pathname.startsWith(`${base}/`)) return pathname.slice(base.length) || '/';
  return pathname || '/';
}

export function activeSection(pathname) {
  pathname = sitePath(pathname);
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/events')) return 'events';
  if (pathname.startsWith('/carmelites')) return 'carmelites';
  if (pathname.startsWith('/vocations')) return 'vocations';
  if (pathname.startsWith('/members')) return 'members';
  if (pathname.startsWith('/policies')) return 'policies';
  if (pathname.startsWith('/about')) return 'about';
  return '';
}
