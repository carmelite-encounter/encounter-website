// Encounter site content. Edit here; every page renders from these structures.
// Placeholders are marked with [square brackets] — replace before launch.

const WP = 'https://encounter.uk.net/wp-content/uploads/';

export const CONTACT = {
  email: 'encounter@carmelite.org.uk',
  whatsapp: '+44 7933 765367',
  whatsappUrl: 'https://wa.me/447933765367',
  vocationsEmails: ['vocations@carmelite.org.uk', 'vocations@ocd.ie'],
  vocationsPhone: '+44 7884 575767',
  socials: [
    { label: 'Instagram', handle: '@carmelite_encounters', href: 'https://www.instagram.com/carmelite_encounters/' },
    { label: 'TikTok', handle: '@carmelite_encounters', href: 'https://www.tiktok.com/@carmelite_encounters' },
    { label: 'YouTube', handle: '@carmeliteencounters', href: 'https://www.youtube.com/@carmeliteencounters' },
  ],
};

export const NAV = [
  { key: 'home', label: 'Home', href: '#/' },
  { key: 'events', label: 'Events', href: '#/events' },
  { key: 'carmelites', label: 'Carmelites', href: '#/carmelites' },
  { key: 'vocations', label: 'Vocations', href: '#/vocations' },
  { key: 'members', label: 'Members', href: '#/members' },
  { key: 'contact', label: 'Contact', href: '#/contact' },
];

export const EVENT_TYPES = ['Retreat', 'Festival', 'Pilgrimage', 'Living Flame Group', 'Talk/Course', 'Social'];

// To add an event, copy one block into this list. It needs an id, a title, a type
// (one of EVENT_TYPES), and a start date written YYYY-MM-DD. It then shows on the
// calendar, and the other fields are the text that appears when someone clicks it.
// Leave start empty when the date is not set yet — it will sit under "Dates to be announced".
// Optional: end, subtitle, time, venue, address, description, cost, bookingUrl, bookingLabel, contact, agenda, travel, faqs.
const LF_PLACE = {
  venue: 'Our Lady of Mount Carmel and St Simon Stock',
  address: 'Kensington, London W8 4BB',
};

function fridaysOf(year, month) {
  const dates = [];
  const cursor = new Date(Date.UTC(year, month - 1, 1));
  while (cursor.getUTCMonth() === month - 1) {
    if (cursor.getUTCDay() === 5) dates.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return dates;
}

function livingFlameLabel(iso) {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const [year, month, day] = iso.split('-').map(Number);
  return `Friday ${day} ${months[month - 1]} ${year}`;
}

// Each month begins on its first Friday. Only the weeks named in the programme are kept,
// so a fifth Friday is left clear. August 2026–October 2026 have already passed.
const LF_MONTHS = [
  {
    year: 2026, month: 11, theme: 'The God Within · St Elizabeth of the Trinity',
    weeks: [
      { title: 'The Word', body: 'John 14:15–23. The Father and the Son make their home in the one who loves — heaven begun in the soul. With Bro Elliot.' },
      { title: 'The School', body: 'Elizabeth of the Trinity, dead at twenty-six. Selections from Heaven in Faith, the retreat she wrote in her last months, and her prayer O my God, Trinity whom I adore. With Fr Emmanuel.' },
      { title: 'The World', body: 'Recollection in a loud life: the inner cell on the bus, in the library, in a room you cannot switch off. With Sr Madhu.' },
      { title: 'The Flame', body: 'Holy hour. The Presence without, adored by the Presence within. With Fr Yamai.' },
    ],
  },
  {
    year: 2026, month: 12, theme: 'The Dark Night and the Light · St John of the Cross',
    weeks: [
      { title: 'The Word', body: 'Isaiah 9:1–6. The people who walked in darkness have seen a great light — the Advent text, and John’s whole theology in one verse.' },
      { title: 'The School', body: 'The poem The Dark Night, read entire. What the night is, what it is not, and why John calls it a surer guide than the noonday. With Fr Joseph.' },
      { title: 'Christmas get-together', body: 'The last Living Flame of the year. There is no meeting on Christmas Day.' },
    ],
  },
  {
    year: 2027, month: 1, theme: 'Among the Pots and Pans · Brother Lawrence',
    weeks: [
      { title: 'The Word', body: 'Colossians 3:17 and 23. Whatever you do, in word or deed. The year begins with Brother Lawrence, who found God in the kitchen of the Paris Carmel.' },
      { title: 'The School', body: 'The Practice of the Presence of God, read in part, and St Teresa’s line that the Lord walks among the pots and pans.' },
      { title: 'The World', body: 'Your desk, your commute, your washing-up: turning the ordinary day into a continuous conversation.' },
      { title: 'The Flame', body: 'Holy hour.' },
    ],
  },
  {
    year: 2027, month: 2, theme: 'The Little Nothing · St Mary of Jesus Crucified',
    weeks: [
      { title: 'The Word', body: 'Philippians 2:5–11. He emptied himself. Lent begins on Wednesday 10 February. Mariam Baouardy called herself the little nothing.' },
      { title: 'The School', body: 'Mariam’s life and sayings, and the Carmel of Bethlehem. Orphaned in Galilee, left for dead for her faith, canonised in 2015.' },
      { title: 'The World', body: 'Humility is not low self-esteem. What the difference is, and why it matters.' },
      { title: 'The Flame', body: 'Holy hour for the start of Lent.' },
    ],
  },
  {
    year: 2027, month: 3, dates: ['2027-03-05', '2027-03-12', '2027-03-19', '2027-03-26'],
    theme: 'The Guardian · St Joseph, through St Teresa',
    weeks: [
      { title: 'The Word', body: 'Matthew 1:18–25. Joseph’s dream, and what he did when he woke. Teresa named her first convent after him.' },
      { title: 'The School', body: 'St Teresa on St Joseph, from chapter 6 of her Life, and why Carmel adopted him.' },
      { title: 'St Joseph', body: 'His feast. The silent man of the Gospels, who never speaks a word and does everything that is asked of him. The Lenten retreat at SPEC is a separate day, still to be fixed.' },
      { title: 'The Triduum', body: 'Good Friday. Holy Week is 21–27 March, so the usual holy hour gives way to keeping part of the Triduum together.' },
    ],
  },
  {
    year: 2027, month: 4, theme: 'Infinite Joy · St Teresa of Jesus of Los Andes',
    weeks: [
      { title: 'The Word', body: 'John 15:9–11. That my joy may be in you, and that your joy may be full. Easter was 28 March. Her feast is 12 April.' },
      { title: 'The School', body: 'Teresa of the Andes’ letters and diary, read in part. A Chilean Carmelite who died at nineteen, canonised in 1993.' },
      { title: 'The World', body: 'Joy is not the same as fun, or happiness, or a good mood. What it actually is.' },
      { title: 'The Flame', body: 'Easter holy hour.' },
    ],
  },
  {
    year: 2027, month: 5, theme: 'The Living Flame of Love · St John of the Cross',
    weeks: [
      { title: 'The Word', body: 'Acts 2:1–4. Tongues as of fire. Pentecost is Sunday 16 May, which is also the feast of St Simon Stock.' },
      { title: 'The School', body: 'The Living Flame of Love, read entire. It is only four stanzas, and it is the poem this group is named after.' },
      { title: 'The World', body: 'What the Holy Spirit actually does in an ordinary life, and how you would know.' },
      { title: 'The Flame', body: 'Pentecost holy hour.' },
    ],
  },
  {
    year: 2027, month: 6, theme: 'Carmel in the World · the Secular Order',
    weeks: [
      { title: 'The Word', body: 'Matthew 5:13–16. Salt and light. The month ends the academic year with the question of how to carry Carmel into ordinary life.' },
      { title: 'The School', body: 'The Secular Carmelite way of life: lay people, married and single, who promise to live this prayer at home and at work.' },
      { title: 'The World', body: 'What a Carmelite prayer life looks like in a job, a flat, a marriage.' },
      { title: 'The Flame', body: 'Holy hour.' },
    ],
  },
  {
    year: 2027, month: 7, theme: 'The Prophet · Elijah',
    weeks: [
      { title: 'The Word', body: '1 Kings 18:20–39 and 19:1–13. Fire on Carmel, then the broom tree, then the still small voice. Our Lady of Mount Carmel is 16 July; Elijah, 20 July.' },
      { title: 'The School', body: 'Elijah as spiritual father of Carmel: why the first hermits settled on his mountain.' },
      { title: 'The World', body: 'Zeal and exhaustion. Burnout, and how God treats it.' },
      { title: 'The Flame', body: 'Holy hour. Our Lady of Mount Carmel falls on 16 July, Elijah on 20 July.' },
    ],
  },
  {
    year: 2027, month: 8, skip: ['2027-08-06'], theme: 'Faithful unto Death · the martyrs of Carmel',
    weeks: [
      { title: 'The Word', body: 'Revelation 2:10. Be faithful unto death, and I will give you the crown of life. There is no Kensington meeting on 6 August: World Youth Day in Seoul runs 3–8 August.' },
      { title: 'The School', body: 'The nuns of Compiègne, Titus Brandsma, and Teresa Benedicta of the Cross. Their feasts fall on 17 July, 26 July and 9 August.' },
      { title: 'The World', body: 'Where courage comes from, and whether prayer makes people braver.' },
    ],
  },
  {
    year: 2027, month: 9, theme: 'God Is Love · St Teresa Margaret of the Sacred Heart',
    weeks: [
      { title: 'The Word', body: '1 John 4:7–16. God is love, and whoever abides in love abides in God. Her feast is 1 September, the start of the academic year.' },
      { title: 'The School', body: 'Teresa Margaret entered the Carmel of Florence at seventeen and died at twenty-two. Her sisters remembered her in the infirmary.' },
      { title: 'The World', body: 'Love as care: looking after people who are hard to look after. And last September’s rules of life — what stuck?' },
      { title: 'The Flame', body: 'Holy hour.' },
    ],
  },
  {
    year: 2027, month: 10, theme: 'The Little Way · St Thérèse of Lisieux',
    weeks: [
      { title: 'The Word', body: 'Matthew 18:1–4. Unless you become like little children. Her feast is today.' },
      { title: 'The School', body: 'Story of a Soul, read in part. She entered Carmel at fifteen, died at twenty-four, and is a Doctor of the Church.' },
      { title: 'The World', body: 'Smallness in a culture of platforms, ambition and going viral.' },
      { title: 'The Flame', body: 'Holy hour for her feast.' },
    ],
  },
  {
    year: 2027, month: 11, theme: 'Hope in Hard Places · St Raphael Kalinowski',
    weeks: [
      { title: 'The Word', body: '2 Corinthians 4:7–10. Afflicted in every way, but not crushed. All Carmelite Saints is 14 November; All Carmelite Souls, the 15th.' },
      { title: 'The School', body: 'Raphael Kalinowski: ten years in Siberia, then a Discalced Carmelite and a confessor. His feast is 19 November. The first Discalced friar canonised since John of the Cross.' },
      { title: 'The World', body: 'What suffering does to a person, and what makes the difference between bitterness and holiness.' },
      { title: 'The Flame', body: 'Holy hour for the saints and souls of Carmel. Bring the names of your own dead.' },
    ],
  },
  {
    year: 2027, month: 12, theme: 'The Word on the Road · St John of the Cross',
    weeks: [
      { title: 'The Word', body: 'John 1:1–14. In the beginning was the Word. His feast is 14 December.' },
      { title: 'The School', body: 'The Christmas poetry he wrote in prison in Toledo: the ballad on In principio erat Verbum, and the verse Del Verbo divino.' },
      { title: 'The World', body: 'Making room. What it would take to give Christ lodging in the busiest month of the year.' },
      { title: 'The Flame', body: 'The Advent vigil, on Christmas Eve: a candlelit holy hour, the year gathered into one silence, Benediction, and a Christmas social. Bring friends.' },
    ],
  },
];

function livingFlameWeeks() {
  return LF_MONTHS.flatMap((plan) => {
    let dates = plan.dates || fridaysOf(plan.year, plan.month);
    if (plan.skip) dates = dates.filter((date) => !plan.skip.includes(date));
    return plan.weeks.flatMap((week, index) => {
      const date = dates[index];
      if (!date) return [];
      return [{
        id: `lf-${date}`,
        title: `Living Flame: ${week.title}`,
        subtitle: plan.theme,
        type: 'Living Flame Group',
        start: date,
        end: date,
        dateLabel: livingFlameLabel(date),
        time: '7.45pm',
        ...LF_PLACE,
        online: false,
        description: week.body,
        cost: '',
        bookingUrl: 'https://wa.me/447933765367',
        bookingLabel: 'Ask to join',
        contact: 'encounter@carmelite.org.uk',
        agenda: [],
        travel: '',
        faqs: [],
      }];
    });
  });
}
export const EVENTS = [
  {
    id: 'advent-retreat-2026', title: 'Advent Day Retreat', subtitle: 'Prepare him room',
    type: 'Retreat', start: '2026-12-05', end: '2026-12-05', dateLabel: 'Saturday 5 December 2026 [date TBC]', time: '10.00am – 4.00pm [TBC]',
    venue: 'Carmelite Priory, Boars Hill', address: 'Boars Hill, Oxford OX1 5HB', online: false,
    description: 'A quiet day for young adults to slow down before Christmas — prayer, silence, the sacraments and good company with the Friars.',
    image: WP + '2023/12/IMG-20231010-WA0005-1.jpg', cost: 'Free', bookingUrl: '#', bookingLabel: 'Reserve your place',
    contact: 'encounter@carmelite.org.uk', vocations: true,
    agenda: [
      { time: '10.00', item: 'Welcome and opening session' }, { time: '10.45', item: 'Group sharing' },
      { time: '11.30', item: 'Confession and Adoration' }, { time: '12.15', item: 'Mass' },
      { time: '13.15', item: 'Lunch together' }, { time: '14.30', item: 'Talk and silent prayer' },
      { time: '16.00', item: 'Closing blessing' },
    ],
    travel: '[Nearest station, bus routes and parking — to be confirmed.] Need a lift? Register, then email us and we’ll try to organise one.',
    faqs: [
      { q: 'Do I need to have been on a retreat before?', a: 'Not at all. The day is designed for anyone, whatever stage you are at in faith.' },
      { q: 'What should I bring?', a: 'Comfortable clothes, a notebook if you like to write, and something to share at lunch [TBC].' },
      { q: 'Is there a cost?', a: 'The day is free. Donations towards the running of Encounter are always welcome.' },
    ],
  },
  {
    id: 'come-and-see-2027', title: 'Come and See Weekend', subtitle: 'For men discerning Carmelite life',
    type: 'Retreat', start: null, end: null, dateLabel: '[Dates TBC] · 2027', time: 'Friday evening – Sunday lunch',
    venue: 'Carmelite Priory, Boars Hill', address: 'Boars Hill, Oxford OX1 5HB', online: false,
    description: '[Placeholder] A weekend sharing the prayer and community life of the Friars, with space to ask questions about a vocation.',
    image: WP + '2023/11/IMG-20230926-WA0016-1-1024x768.jpg', cost: 'Free', bookingUrl: '#/contact', bookingLabel: 'Speak to the vocations director',
    contact: 'vocations@carmelite.org.uk', vocations: true, agenda: [], travel: '', faqs: [],
  },
  {
    id: 'wyd-seoul-2027', title: 'World Youth Day Seoul 2027', subtitle: 'In the Silence, I Found Courage',
    type: 'Pilgrimage', start: '2027-08-03', end: '2027-08-08', dateLabel: 'Tuesday 3 – Sunday 8 August 2027', time: '',
    venue: 'Seoul, South Korea', address: 'With the Discalced Carmelites', online: false,
    description: 'A Carmelite journey from interior fire to mission. In stillness we hear God’s voice; from silence and trust, courage is born (Is 30:15).',
    image: WP + '2026/02/ChatGPT-Image-Feb-3-2026-at-12_00_33-PM-683x1024.jpg', cost: '[TBC]',
    bookingUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfEYLrqgfJJ66My5_y5IEurj6PO2fjCmgQy5No-k0eIbMDRvw/viewform', bookingLabel: 'Register interest',
    contact: 'encounter@carmelite.org.uk', agenda: [], travel: '', faqs: [],
  },
  ...livingFlameWeeks(),
  {
    id: 'lenten-retreat-spec-2027', title: 'Lenten Retreat', subtitle: 'SPEC, Pinner',
    type: 'Retreat', start: null, end: null, dateLabel: 'March 2027 · SPEC · date to be confirmed',
    time: '', venue: 'SPEC — Spiritual & Personal Encounter with Christ', address: '125 Waxwell Lane, Pinner, London HA5 3EP', online: false,
    description: 'The Lenten retreat for Living Flame, at SPEC in Pinner. The date is not fixed yet.',
    cost: '', bookingUrl: 'https://wa.me/447933765367', bookingLabel: 'Ask to join',
    contact: 'encounter@carmelite.org.uk', agenda: [], travel: '', faqs: [],
  },
  // —— past ——
  {
    id: 'encounter-festival-2026', title: 'Encounter Festival 2026', subtitle: 'In the Silence, Courage is Formed',
    type: 'Festival', start: '2026-06-26', end: '2026-06-28', dateLabel: 'Friday 26 – Sunday 28 June 2026', time: '',
    venue: 'SPEC — Spiritual & Personal Encounter with Christ', address: '125 Waxwell Lane, Pinner, London HA5 3EP', online: false,
    description: 'A weekend of prayer, reflection, silence, community and joyful celebration for young adults.',
    image: WP + '2026/04/compressed_poster_1-1-683x1024.jpg', cost: '', bookingUrl: '', contact: '', agenda: [], travel: '', faqs: [],
  },
  {
    id: 'lenten-retreat-2026', title: 'Lenten Retreat 2026', subtitle: 'A day to prepare for Easter',
    type: 'Retreat', start: '2026-03-28', end: '2026-03-28', dateLabel: 'Saturday 28 March 2026', time: '10.00am – 4.00pm',
    venue: 'St Joseph’s Catholic Church', address: 'Bull Lane, Chalfont St Peter SL9 8RY', online: false,
    description: 'A morning of recollection and prayer, followed by an early Easter party.',
    image: WP + '2026/01/LENTEN-RETREAT_Page_1-724x1024.jpg', cost: 'Free', bookingUrl: '', contact: '', agenda: [], travel: '', faqs: [],
  },
  {
    id: 'jubilee-rome-2025', title: 'Jubilee Pilgrimage to Rome', subtitle: 'Pilgrims of Hope',
    type: 'Pilgrimage', start: '2025-07-26', end: '2025-08-04', dateLabel: '26 July – 4 August 2025', time: '',
    venue: 'St Peter’s Basilica, Rome', address: 'Jubilee of Youth', online: false,
    description: 'Young adults joined the Jubilee of Youth week with the Carmelites.',
    image: WP + '2024/03/Jubilee-Rome-Trip-2025-2.png', cost: '', bookingUrl: '', contact: '', agenda: [], travel: '', faqs: [],
  },
];
export const PAST_IDS = ['encounter-festival-2026', 'lenten-retreat-2026', 'jubilee-rome-2025'];

export const GROUPS = [
  { id: 'lfg-kensington', name: 'London', when: 'Fridays at 7.45pm', venue: 'Our Lady of Mount Carmel and St Simon Stock, Kensington W8 4BB', join: 'Ask in the Encounter WhatsApp Community' },
];

export const RESOURCE_TYPES = ['Video series', 'Books', 'Articles', 'Downloads', 'Podcast', 'Magazine'];
export const RESOURCES = [
  { type: 'Podcast', title: 'The Encounter Podcast', meta: 'Friars & young adults', body: 'Conversations between friars and young adults about knowing God. It is Encounter’s own record of the charism as people actually speak of it. Listen if you want Carmel in ordinary voices before you open a classic.', href: 'https://www.youtube.com/playlist?list=PLzllzrmnuStsNbuq1vmqB03ZYoCMc3iJl', action: 'Listen' },
  { type: 'Magazine', title: 'Encounter Monthly', meta: 'Monthly word of wisdom', body: 'A short reflection each month from the community, meant to keep the weeks from passing without prayer. Read it when you want one page that turns you back to God.', href: 'https://drive.google.com/drive/folders/14cjYJkgk5_nRSBmRw01R1RYQxW2YwGvg', action: 'Read' },
  { type: 'Video series', title: 'Living Flame: The Spiritual Life', meta: 'Playlist', body: 'Talks from the Living Flame groups, kept so anyone can hear them. They stay with Teresa, John and Thérèse, and with the real difficulty of trying to pray. Watch if you are starting, or if prayer has gone dry.', href: 'https://www.youtube.com/playlist?list=PLzllzrmnuStuZg2TGDcvKUSKNEe82Yk69', action: 'Watch' },
  { type: 'Video series', title: 'Living Flame: Community & Mental Health', meta: 'Playlist', body: 'A series from the same groups on living with other people and with your own mind. Carmel has never treated the interior life as separate from being human. Watch if you want the tradition to speak to anxiety, friendship and ordinary pressure.', href: 'https://youtube.com/playlist?list=PLzllzrmnuStsmbctXzJjJvJIYkG2-Gz9A', action: 'Watch' },
  { type: 'Video series', title: 'CACS talks', meta: 'Centre for Applied Carmelite Spirituality', body: 'The Centre at Boars Hill exists so the tradition can be studied and prayed, not only admired. These are talks from the friars’ own house in Oxford. Watch if you want a slower account of Carmelite prayer than a short article can give.', href: 'https://encounter.uk.net/cacs/', action: 'Watch' },
  { type: 'Articles', title: 'What is spiritual direction?', meta: 'Accompaniment', body: 'Spiritual direction is an old Carmelite practice: someone further along helps you notice what God is doing in your life. This piece says what it is, and what it is not. Read it if you are wondering whether to ask for accompaniment.', href: 'https://encounter.uk.net/spiritual-direction/', action: 'Read' },
  { type: 'Articles', title: 'Guided silent retreats', meta: 'Oxford or online', body: 'An individually guided retreat is how many people first spend real time in Carmelite silence, at Oxford or online. A director meets you; the rest is prayer. Read this if a single day away is not enough and you want to know what a longer silence asks.', href: 'https://www.carmelite.uk.net/online-talks-retreats/individually-guided-retreat/', action: 'Read' },
  { type: 'Articles', title: 'The Little Way of St Thérèse', meta: 'Article', body: 'Thérèse of Lisieux, a Carmelite who died at twenty-four and was later named a doctor of the Church, taught that holiness is small: trust, hidden love, the next duty. Read this if the great books feel far off and you need a way of praying that fits an ordinary day.', href: 'https://encounter.uk.net/the-little-way/', action: 'Read' },
  { type: 'Books', title: 'The Interior Castle', meta: 'St Teresa of Ávila', body: 'Teresa wrote this near the end of her life, for her nuns, as a map of prayer: the soul as a castle of many rooms, with God at the centre. It is the book that taught Carmel to speak of prayer as a journey inward. Read it if you want the charism in the reformer’s own words.', href: 'https://www.ccel.org/ccel/t/teresa/castle2/cache/castle2.pdf', action: 'Read' },
  { type: 'Books', title: 'Story of a Soul', meta: 'St Thérèse of Lisieux', body: 'Thérèse wrote this under obedience, for her sisters, not as a monument. That is why it still reaches people: a hidden life, simply offered, which the Church later recognised as a doctor’s teaching. Read it to see what the Little Way looks like from the inside.', href: 'https://ccel.org/ccel/t/therese/autobio/cache/autobio.pdf', action: 'Read' },
  { type: 'Books', title: 'The Dark Night', meta: 'St John of the Cross', body: 'John of the Cross wrote this to describe what happens when God draws a person beyond feelings and ideas into a simpler union. It is demanding, and it has steadied people who thought they had lost prayer. Read it when silence feels empty and you need to know that emptiness can be the way.', href: 'https://www.ccel.org/ccel/j/john_cross/dark_night/cache/dark_night.pdf', action: 'Read' },
  { type: 'Downloads', title: 'God Alone Suffices', meta: 'Discernment booklet · PDF', body: 'A short booklet from the Province on vocation: how to listen for a call, to Carmel or elsewhere, without forcing an answer. The title is Teresa’s. Download it if that question is already with you and you want something to read slowly, on your own.', href: '/god-alone-suffices.pdf', action: 'Download' },
];

export const ROLES = ['Friar', 'In formation', 'Secular Carmelite', 'Encounter team'];
export const HOUSES = ['Boars Hill, Oxford', 'Kensington, London', 'Gerrards Cross', 'Ireland'];
// All names are placeholders — replace with real members (with consent).
export const MEMBERS = [
  { id: 'friar-a', name: 'Fr [Name], OCD', role: 'Friar', title: 'Prior', house: 'Boars Hill, Oxford', bio: '[One line on his ministry — e.g. retreats and spiritual direction.]' },
  { id: 'friar-b', name: 'Fr [Name], OCD', role: 'Friar', title: 'Vocations Director', house: 'Kensington, London', bio: '[One line — accompanies those discerning a call to Carmel.]' },
  { id: 'friar-c', name: 'Br [Name], OCD', role: 'Friar', title: 'Brother', house: 'Gerrards Cross', bio: '[One line on his work in the community.]' },
  { id: 'friar-d', name: 'Fr [Name], OCD', role: 'Friar', title: 'Parish Priest', house: 'Ireland', bio: '[One line on his parish ministry.]' },
  { id: 'form-a', name: 'Br [Name], OCD', role: 'In formation', title: 'Student brother', house: 'Boars Hill, Oxford', bio: '[One line — studying theology, simply professed.]' },
  { id: 'form-b', name: '[Name]', role: 'In formation', title: 'Novice', house: 'Ireland', bio: '[One line on what drew him to Carmel.]' },
  { id: 'ocds-a', name: '[Name], OCDS', role: 'Secular Carmelite', title: 'Secular Carmelite', house: 'Kensington, London', bio: '[One line on living the charism in lay life.]' },
  { id: 'team-a', name: '[Name]', role: 'Encounter team', title: 'Living Flame Group leader', house: 'Kensington, London', bio: '[One line — leads the London Living Flame Group.]' },
  { id: 'team-b', name: '[Name]', role: 'Encounter team', title: 'Events & communications', house: 'Gerrards Cross', bio: '[One line on organising Encounter events.]' },
];
export const PROFILE_EXTRA = {
  reflection: '[A short personal reflection or testimony in his or her own words — two or three sentences about prayer, community, or how they first encountered Carmel.]',
  involved: ['[Living Flame Groups]', '[Retreats & days of recollection]', '[Spiritual direction]'],
};

export const POLICY_CATEGORIES = ['Safeguarding', 'Codes of Conduct'];
export const POLICIES = [
  { cat: 'Safeguarding', title: 'Young Adult Ministry Safeguarding Policy', summary: 'How the Young Adult Ministry keeps every participant safe.', updated: '19 October 2026', version: '', href: '/young-adult-ministry-safeguarding-policy.pdf' },
  { cat: 'Codes of Conduct', title: 'Social Media and Private Communication Policy', summary: 'How we keep people safe on social media and in private messages.', updated: '19 October 2026', version: '', href: '/social-media-and-private-communication-policy.pdf' },
].map((p, i) => ({ ...p, id: 'p' + i }));
export const SAFEGUARDING = {
  name: 'Fr. Jerome Ituah, OCD',
  role: 'Promoter, Young Adult Ministry and Safeguarding Lead',
  province: 'Discalced Carmelite Friars, Anglo-Irish Province',
  date: '25 October 2026',
};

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

export default { CONTACT, NAV, EVENT_TYPES, EVENTS, PAST_IDS, GROUPS, RESOURCE_TYPES, RESOURCES, ROLES, HOUSES, MEMBERS, PROFILE_EXTRA,
  POLICY_CATEGORIES, POLICIES, SAFEGUARDING, SAINTS, PATHWAYS, STAGES, VOCATION_FAQS, STORIES, VOCATION_PAGES };
