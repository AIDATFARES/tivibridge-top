export const faqCategories = [
  {
    id: 'basics',
    title: 'About Tivibridge',
    items: [
      { q: 'What is Tivibridge?', a: 'Tivibridge is an IPTV subscription service. Instead of an aerial, a dish or a cable box, live television, films and series travel to you over your home internet. You install a player app on a TV, stick, phone or computer, then log in with the details we send. Every common device has a [setup guide](/installation/) of its own.' },
      { q: 'Is it written Tivibridge, Tivi Bridge or Tivibridge IPTV?', a: 'All of them appear in searches: Tivibridge, TiviBridge, Tivi Bridge, Tivibridge IPTV, Tivibridge TV. They point to the same service, and tivibridge.top is its official website.' },
      { q: 'What does a subscription include?', a: 'Each plan unlocks 50,000+ live channels, 200,000+ VOD films and series, 4K and Full HD streams and a built-in TV guide. Plans only differ in length and in how many screens can play together. The [channels page](/channels/) explains how the line-up is sorted.' },
      { q: 'Can I test Tivibridge before buying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and internet line.' },
      { q: 'Which regions is the service made for?', a: 'It is built for households in the USA, Canada and Europe, and the line-up also holds channels from many other parts of the world. Live elsewhere? [Ask first](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a subscription run?', a: 'Three options: 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) puts the total next to the monthly price on every card.' },
      { q: 'What is a "screen"?', a: 'A device that is playing at that very moment. The app can sit on as many devices as you like; the plan only caps how many stream together.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes. Two screens on the same length cost 10% less than two separate one-screen plans, which suits a shared home.' },
      { q: 'Can I add a screen or extend later?', a: 'Normally yes. [Write to the team](/contact/) with your current plan and they will explain how to add a screen or stretch the subscription.' },
      { q: 'Does my plan renew on its own?', a: 'No. This site stores no card details, so nothing is ever charged automatically. Renewing is your decision, made in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) goes through each one.' },
      { q: 'Which player app should I install?', a: 'That depends on the device. When you order we suggest an app that runs well on your model, and the [login types answer](/support/getting-started/#login-types) shows what each kind of app asks for.' },
      { q: 'Does it work while I am travelling?', a: 'Yes. The login works on any internet connection, provided you stay inside the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'After the order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address through WhatsApp. The [login types answer](/support/getting-started/#login-types) spells out the differences.' },
      { q: 'Is installation complicated?', a: 'Not really. Install a player, type in the login and wait for the list to load, a few minutes in all. Use the [guide for your device](/installation/) or ask us to talk you through it.' },
      { q: 'Is the TV guide included?', a: 'Yes, the EPG comes with every plan and shows now and next in players that support it. If the guide stays empty, the [empty guide fix](/support/troubleshooting/#empty-guide) normally cures it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order form](/order/). The team confirms the payment steps and switches on your line inside the chat. Nothing is paid on this website.' },
      { q: 'What if it does not work for me?', a: 'Suppose a technical fault stops you watching and we cannot solve it within 5 days of purchase: you may request a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan on about 10 Mbps for each Full HD screen and 25 Mbps or more for each 4K screen. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) lists the checks in the right order.' },
      { q: 'One channel refuses to play. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More ideas live on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any hour. A person answers WhatsApp messages about setup, playback and your account day and night.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial really cost nothing?', a: 'Correct: no charge and no card details. You pay only if you later choose a [plan](/pricing/).' },
  { q: 'What do I get during the trial?', a: 'Test access to the same line-up paying customers use, so you can try live channels, the TV guide and 4K playback on your own TV and connection.' },
  { q: 'How many days is it?', a: 'The team states the exact length in the WhatsApp chat when it sends the access. It is long enough to try your favourite channels and your broadband.' },
  { q: 'What should I test?', a: 'Open the channels you watch most, play a 4K title, check the TV guide and use the app on the device you will really watch on. If anything stutters, the [buffering guide](/blog/fix-iptv-buffering/) can help.' },
  { q: 'How do I request it?', a: 'Complete the short form on this page. It opens WhatsApp with your answers already typed, and all you do is press send.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit pays for one month of one client connection. A 12-month, one-screen line uses 12 credits; a 3-month, two-screen line uses 6.' },
  { q: 'Who decides the retail price?', a: 'You do, to fit your own market. The [profit calculator](/reseller/#calculator) gives a quick view of your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit package and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are their first contact. Tivibridge supports you, the reseller, on WhatsApp around the clock, and your customers can read the public [setup guides](/installation/).' },
];
