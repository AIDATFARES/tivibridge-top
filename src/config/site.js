/**
 * Tivibridge — central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for Tivibridge.
 */

export const site = {
  name: 'Tivibridge',
  shortName: 'Tivibridge',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['TiviBridge', 'Tivi Bridge', 'Tivibridge IPTV', 'Tivibridge TV', 'Tivi Bridge IPTV', 'Tivi Bridge TV', 'tivibridge.top'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.tivibridge.top',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, sport, films and series in up to 4K, bridged to the screens you already own.',
  description:
    'Tivibridge (also typed Tivi Bridge IPTV): the best IPTV subscription for the USA, Canada and Europe, with 50,000+ live channels, 200,000+ VOD films and series in 4K, a TV guide, 1 to 3 screens and 24/7 support.',
  ogImage: '/og/tivibridge-share.png',
  themeColor: '#12140d',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello Tivibridge, could you explain your IPTV plans to me?',
  header: 'Hi Tivibridge, I have one question before ordering.',
  support: 'Hi Tivibridge, I need help setting things up.',
  help: (topic) => `Hi Tivibridge, I read "${topic}" in your help centre but it is still not working for me.`,
  installation: (device) => `Hi Tivibridge, could you help me install the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello Tivibridge, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hello Tivibridge, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What is the next step?`,
  channels: 'Hi Tivibridge, could you tell me whether the channels I watch are in your line-up?',
  category: (name) => `Hi Tivibridge, I would like details about your ${name} section.`,
  freeTrial: 'Hello Tivibridge, I would like to request a free trial of the service.',
  reseller: (credits, price) =>
    credits
      ? `Hello Tivibridge, I would like the ${credits}-credit reseller package (${price}).`
      : 'Hello Tivibridge, please send me details about your reseller program.',
  resellerDemo: 'Hello Tivibridge, could you show me the reseller panel before I buy credits?',
  footer: 'Hi Tivibridge, I would like to ask the team something.',
};
