import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tivibridge | About the Team Behind the IPTV Service';
const description =
  'Tivibridge (Tivi Bridge IPTV): about our best-value IPTV service for the USA, Canada and Europe with 50,000+ channels, 200,000+ VOD, free trial and 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, setup guides and [policies](/terms-of-service/) are all published on this site, so you decide with the full picture.' },
  { icon: 'devices', title: 'No new gear', text: 'Tivibridge runs on the [devices already in your home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you read only the steps that apply to you.' },
  { icon: 'chat', title: 'People, not bots', text: 'Your message reaches a team member who looks at your actual setup. Start from the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Tivibridge"
        lead="Tivibridge (also written Tivi Bridge, Tivibridge IPTV or Tivibridge TV) is a [4K IPTV service](/features/) for people who want live TV, sport and films on their own schedule, with no cable contract, no dish and no technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tb-series-wall.webp" alt="Tivibridge player showing a wall of series covers with years and scores" width={1920} height={952} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What Tivibridge offers</h2>
            <p>
              Tivibridge delivers live channels and an on-demand library over your internet connection, in up to 4K. Install a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the whole line-up opens, sorted by genre and country.
            </p>
            <h2>The idea behind it</h2>
            <p>
              Hardly any home shares one screen today. The match is on in the lounge, a drama plays on a tablet and the news runs on a phone, often at the same moment. Tivibridge is built around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Tivibridge in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="What we stand for" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Made for the USA, Canada and Europe</h2>
            <p>
              Tivibridge serves viewers in the USA, Canada and Europe, with national and local channels from those regions beside packages from the rest of the world. Hunting for something specific? Read the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer Tivibridge to their own clients through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs.
            </p>
            <h2>Rights holders</h2>
            <p>
              Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices are acted on.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">See plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tb-college-football.webp" alt="Tivibridge player with a live American football game and a list of US sports channels" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Ask before you buy" text="Send a WhatsApp message first. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
