/**
 * Tivibridge help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Start here',
    seoTitle: 'Tivibridge | Getting Started: Order, Login, First Channel',
    metaDescription: 'Tivibridge getting started: the best IPTV subscription begins with a WhatsApp order, an Xtream, M3U or MAG login and an app for 50,000+ channels.',
    intro: 'Everything for your first day: how an order works, which login you will receive, what kind of app to install and how to reach your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How an order works',
        body: [
          'Pick a length and a screen count on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A member of the Tivibridge team replies in that chat, confirms the total and the way to pay, then switches your line on. Nothing is ever paid on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login will I get?',
        body: [
          'An **Xtream Codes** login has three parts: a server address, a username and a password. Most modern players prefer it because it loads channel groups, the guide, films and series in one go.',
          'An **M3U link** is a single web address holding the whole playlist, useful for VLC, older apps and some Smart TV players. A **MAG portal** is an address you type into a MAG box, which identifies your box by its MAC address.',
          'Tell us which device you own and we send the login that fits it. Every [device guide](/installation/) shows where the details go.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Tivibridge is watched inside player apps built by independent developers. The right one depends on your hardware, so the team recommends an app that currently runs well on your model.',
          'Once it is installed, follow the [guide for your device](/installation/). The player may sit on any number of devices; the plan only limits how many stream at the same time.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Copy the details exactly as we sent them. Usernames and passwords are case-sensitive, and even a trailing space causes an error. The first load fetches the channel list and the guide, which can take a minute or two.',
          'When it has finished, star the channels you watch most and they will rise to the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How to ask for the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels you care about. WhatsApp opens with your answers ready to send.',
          'Test access arrives in the chat at no cost, and you choose a plan only if you like what you see. The [plan length guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Tivibridge | Fix Buffering, Login Errors and Empty Guide',
    metaDescription: 'Tivibridge troubleshooting for the #1 IPTV service: fix buffering, a refused login, a blank TV guide, a dead channel or a crashing app, with 24/7 help.',
    intro: 'Fast remedies for the problems we hear about most. If none of them works, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or keeps buffering',
        body: [
          'Restart the device and the router, then replace Wi-Fi with a network cable. While you test, pause downloads, console updates and other streams in the house.',
          'Count the screens on your plan as well: a phone or a second TV still playing in another room uses one. The [buffering guide](/blog/fix-iptv-buffering/) goes through each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Type the details by hand instead of pasting. Look for capital letters, a zero that is really the letter O, and a missing http:// or port number in the server address.',
          'Still failing? Send a photo of the screen to the [team](/contact/) and we check the line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'The guide is a separate data feed that lists what is on now and next. It often appears a few minutes after the first sign-in. Find Refresh EPG or Update guide in the player settings and run it once.',
          'Some players show the guide only with an Xtream Codes login. If you use an M3U link, ask whether another [login type](/support/getting-started/#login-types) would suit you better, and check that the date, time and time zone on the device are correct.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Try two or three other channels. If they work, the trouble is limited to that one, so send us its exact name and the group it sits in.',
          'If nothing plays at all, restart the player and the router and work through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps shutting down',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a nearly full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'Tivibridge | Billing Help: Renewals, Screens and Refunds',
    metaDescription: 'Tivibridge billing help for the best IPTV subscription: renew a plan, add a screen and use the 5-day refund window. Plans from $35, no auto-renewal.',
    intro: 'Renewing, adding screens, refunds and keeping your login to yourself.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'A plan never renews by itself because this website keeps no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen at home? Send your current plan details to the [team](/contact/) and we explain how to move your line to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you may request a refund. The exact terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or hand it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
