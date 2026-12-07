/** Marketing blocks. Every claim in this file must stay true for Tivibridge. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, kick-off to final whistle', text: 'League games, cup ties and international tournaments, with every start time written into the guide so nothing catches you out.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'American leagues: NFL, NBA, MLB, NHL', text: 'National sports networks plus extra one-game channels that pop up on fixture days, so every home team is easy to find.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grand Prix weekends, boxing and MMA cards are filed in folders of their own, so a busy Saturday needs no scrolling.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library of 200,000+ titles', text: 'Recent releases and old favourites, each shown with a cover, a score and a two-line plot before you press play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets in order', text: 'Every show is split into seasons and episodes, so you can begin at the pilot or pick up right after the last one you saw.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'One shelf for 4K', text: 'Ultra HD channels and titles sit together, with Full HD versions close by for weaker connections and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News whenever you want it', text: 'National and international bulletins from breakfast to midnight, with live coverage when a big story lands.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks and local stations', text: 'Major broadcasters and their regional stations, sorted by city, each with what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and lifestyle', text: 'Nature, travel, food, reality and music channels for the nights when there is no game to watch.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoons and kids’ programmes live in their own folder, and most players let you lock it away from the grown-up groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Movie night with the family', text: 'Animated features and all-ages films in the on-demand library, ready for any rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from other countries', text: 'Groups from Europe, Latin America, Africa, the Middle East and Asia, handy in homes where several languages are spoken.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Decide on 1, 2 or 3 screens, then a 3, 6 or 12-month card on the [pricing page](/pricing/). Prefer to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plan cards' },
  { n: 2, title: 'Message us on WhatsApp', text: `Our order form prepares the message for you. Once payment is sorted, your [Xtream, M3U or MAG login](${LOGIN}) arrives in that same chat.`, href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Log in and start watching', text: 'Open the [guide for your device](/installation/), type in the login and the channel list fills up. Stuck on a step? A person replies on WhatsApp.', href: '/installation/', cta: 'Pick your device guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All captures' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & TV' },
  { id: 'vod', label: 'Films & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'college-football', cat: 'sport', tag: 'American football', image: S('tb-college-football'), title: 'Live American football in the player', text: 'A match running in the preview window, next to a column of US sports channels and what each one is airing.' },
  { id: 'series-wall', cat: 'vod', tag: 'Series', image: S('tb-series-wall'), title: 'Series covers grouped by streaming service', text: 'Rows of covers with title, year and score, filed under service folders along the left edge.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('tb-nba-package'), title: 'NBA package, one channel per game', text: 'Every basketball fixture has its own numbered entry, and the preview shows an end-of-game screen.' },
  { id: 'uefa-replay', cat: 'sport', tag: 'Football', image: S('tb-uefa-replay'), title: 'Football replays from European cups', text: 'A cup replay on screen while the list of replay channels fills the middle column.' },
  { id: 'anime-shelf', cat: 'vod', tag: 'Anime', image: S('tb-anime-shelf'), title: 'Anime in the on-demand section', text: 'A grid of animated series covers inside an animation folder, other category groups listed beside it.' },
  { id: 'mlb-package', cat: 'sport', tag: 'Baseball', image: S('tb-mlb-package'), title: 'Baseball, a channel per game', text: 'An MLB package with a pitcher mid-throw in the preview and each fixture as its own list entry.' },
  { id: 'sports-vip', cat: 'live', tag: 'Sports TV', image: S('tb-sports-vip'), title: 'A studio debate on a premium sports group', text: 'An analyst on a sports network channel while the other numbered channels of that VIP group stack up on the left.' },
  { id: 'disney-shelf', cat: 'vod', tag: 'Family series', image: S('tb-disney-shelf'), title: 'Family and teen series by service', text: 'A page of bright series covers for families and teens, each labelled with year and rating.' },
  { id: 'news-aerial', cat: 'live', tag: 'News', image: S('tb-news-aerial'), title: 'A live news broadcast', text: 'A bulletin with a ticker along the bottom edge and a column of news channels on the side.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('tb-champions-replay'), title: 'Champions League replays in the list', text: 'A replayed match open in the player, the numbered channels for that competition alongside it.' },
  { id: 'f1-interview', cat: 'live', tag: 'Motorsport', image: S('tb-f1-interview'), title: 'Formula 1 channels', text: 'A paddock-style interview on a racing channel, with a motorsport channel group and its programme lines to the left.' },
  { id: 'hbo-originals', cat: 'vod', tag: 'Drama', image: S('tb-hbo-originals'), title: 'A drama from a premium group', text: 'A costume drama playing in the built-in player, with a tall column of premium network channels to the left.' },
  { id: 'nhl-night', cat: 'sport', tag: 'Ice hockey', image: S('tb-nhl-night'), title: 'Ice hockey with the programme timeline', text: 'Hockey in the big preview and the programme timeline running along the bottom of the player.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live TV channels' },
  { icon: 'film', value: '200,000+', label: 'VOD films & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: '4K where the source has it', text: 'Many channels and titles come in 4K Ultra HD, the rest in Full HD. The picture you get also depends on the broadcast, your TV and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide built in', text: 'In supported players the [EPG](/support/troubleshooting/#empty-guide) lists what is on now and next, so you stop zapping around to find the game.' },
  { icon: 'devices', title: 'Works on what you own', text: 'Install a player app on a [device that is already in your home](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: `Use the login type your app likes best. The [login types answer](${LOGIN}) explains all three in everyday words.` },
  { icon: 'grid', title: 'A line-up that is easy to scan', text: 'Sport, news, films, kids and world TV are grouped by type and country, so the [channel line-up](/channels/) reads quickly.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Pick how many screens play at once. The app may be installed on more devices; your [plan](/pricing/) only limits simultaneous streams.' },
  { icon: 'chat', title: 'Real people on support', text: 'Write to the [support team](/support/) on WhatsApp at any hour. Someone looks at your setup and answers with a fix, not a canned reply.' },
  { icon: 'gift', title: 'Try it before you pay', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and broadband before spending a cent.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you test Tivibridge on your own screen before you order.' },
  { icon: 'plans', title: 'The full price is on the card', text: '[Every plan](/pricing/) states its length, screens and total. No contract, no add-ons later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels gathered from around the world.' },
];
