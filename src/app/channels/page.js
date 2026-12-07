import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Tivibridge Channels: 50,000+ Live TV, 200,000+ VOD';
const description =
  'Tivibridge channel list: the best IPTV subscription for sport, news, kids and world TV, with 50,000+ channels, 200,000+ VOD titles in 4K and a TV guide.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="The Tivibridge channel list: 50,000+ live, 200,000+ on demand"
        lead="Tivibridge sorts its line-up by genre and by country, so live sport, news, kids’ TV and world packages stay close at hand. Everything is included in every [plan](/pricing/), in 4K or Full HD, with the TV guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player screenshots" title="How the line-up looks inside the player" id="gallery-title">
            Each picture was taken in a player app logged in to the service: live games next to the channel list, news, series and the on-demand shelves. Filter by type, then open a tile at full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery filters />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels in your home?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or look up your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is arranged" title="Five areas, one login" id="groups-title">
            Channel names and packages change, so rather than a list that goes out of date, this page explains how the line-up is arranged. Looking for one channel in particular? [Ask us](/contact/) or search for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tb-hbo-originals.webp" alt="Tivibridge player with a costume drama playing beside a column of premium network channels" width={1920} height={918} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture and guide" title="What you will see on screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles stream in 4K, the rest in Full HD. Your connection and device set the limit, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> shows.</span></li>
              <li><Icon name="check" /> <span><strong>A TV guide that works.</strong> Players with EPG support list what is on now and next. If yours stays blank, try the <Link href="/support/troubleshooting/#empty-guide">guide fix</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> Capacity is planned for busy evenings and big events. If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to check.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Is your favourite channel included?"
        text="Ask before you buy, or check for yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'View Tivibridge plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Check a channel"
      />
    </>
  );
}
