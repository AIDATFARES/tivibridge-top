import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Tivibridge | Best IPTV Subscription: 50,000+ Channels';
const description =
  'Tivibridge (Tivi Bridge IPTV): the best IPTV subscription and #1 IPTV service, with 50,000+ channels and 200,000+ VOD in 4K, free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: photo on the right fading into the dark page colour, copy on the left */}
      <section className="ls-hero" aria-labelledby="hero-title">
        <div className="ls-hero__photo">
          <Image
            className="ls-hero__bg"
            src="/images/sections/tb-hero-friends.webp"
            alt="Three friends cheering a match on the sofa with drinks and popcorn, streaming with Tivibridge IPTV"
            fill
            sizes="(max-width: 860px) 100vw, 66vw"
            priority
            unoptimized
          />
          <div className="ls-hero__shade" aria-hidden="true" />
        </div>
        <div className="container ls-hero__inner">
          <div className="ls-hero__copy">
            <p className="ls-hero__pill">{homeFrom ? `Best IPTV subscription · plans from ${homeFrom}` : 'The official Tivibridge website'}</p>
            <h1 id="hero-title">Tivibridge IPTV: every match, film and series, delivered to the screens in your home</h1>
            <p className="lead">
              Tivibridge, also searched as Tivi Bridge IPTV or Tivibridge TV, connects your living room to <Link href="/channels/">50,000+ live channels</Link> and a library of 200,000+ films and series. Streams reach up to 4K from servers with 99.9% uptime, through a free player app on a <Link href="/devices/">TV, stick, phone or computer</Link>, and each device has its own <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Start a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="ls-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> Support day and night</li>
              {lowestMonthly && <li><Icon name="plans" /> From about {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only */}
      <section className="specs" aria-label="Tivibridge key facts">
        <ul className="specs__list">
          {highlights.slice(0, 4).map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="Three lengths, one to three screens, one clear price" id="plans-title" center>
            Every Tivibridge plan includes the full [channel line-up](/channels/), the film and series library, 4K and Full HD, the TV guide and [support at any hour](/support/). The longer you subscribe, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="See the channel lists and live feeds before you subscribe" id="gallery-title">
            These are unedited captures from a player app: live sport, news, series and film shelves. All of it comes with one [Tivibridge plan](/pricing/), and the [channels page](/channels/) explains how the groups are sorted. Tap a capture to enlarge it.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Curious how it looks on your own TV?</p>
              <p>Compare the <Link href="/pricing/">plans</Link>, look up your <Link href="/devices/">device</Link> or ask whether your favourite channel is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title" center>
            No dish on the roof, no installer visit and no rented box. A [compatible device](/devices/) and your home internet are all you need.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Categories */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="The line-up" title="Live TV and on-demand, sorted so you find things fast" id="cats-title">
            Sport, films, news, children’s shows and world channels each get their own corner, so tonight’s game or the next episode is only a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section section--alt" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One login, every room</span>
              <h2 id="home-title">Choose as many screens as your household uses</h2>
              <p className="lead">
                With two or three screens, the game can play in the lounge, a series in the bedroom and a cartoon on a tablet, all at once and all on one Tivibridge login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two single-screen plans</span></li>
                <li><Icon name="check" /> <span>Put the player on as many devices as you wish; the plan only limits simultaneous streams</span></li>
                <li><Icon name="check" /> <span>Not sure which length to pick? Read the <Link href="/blog/choose-iptv-plan/">plan length guide</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/sections/tb-couple-tv.webp"
                alt="A couple on a sofa facing a wall-mounted TV in a brick-walled living room, ready to watch Tivibridge channels"
                width={1400}
                height={934}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Watch on the screens you already have" id="devices-title">
            Tivibridge runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Run your own IPTV business on the Tivibridge panel</h2>
              <p className="lead">
                Buy credits in bulk, create client lines in your own panel and decide your own retail price. One credit covers one month of one connection, and packages begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A panel of your own</strong> to create, renew and follow lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the Tivibridge team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions people ask before subscribing" id="faq-title">
              Short answers to the most common questions. The [full FAQ](/faq/) and the [help centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two hands-on IPTV guides" id="blog-title">
            Two long, practical articles by the Tivibridge team. Read them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to watch with Tivibridge?"
        text="Pick a plan today, or [request a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'Choose a Tivibridge plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Free trial on WhatsApp"
      />
    </>
  );
}
