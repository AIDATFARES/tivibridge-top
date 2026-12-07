'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;
const audience = { 1: 'Solo viewer', 2: 'Two rooms', 3: 'Full home' };

/**
 * Accessible segmented control (radiogroup, arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}

function PlanRow({ duration, devices, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null && duration.months > 1 ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);
  const perks = [
    `${duration.months} months on ${screensLabel(devices)}`,
    '50,000+ live channels from everywhere',
    '200,000+ VOD movies and series',
    '4K Ultra HD and Full HD quality',
    'EPG TV guide in supported players',
    'TV, stick, phone, tablet and PC',
    'Free trial before you pay',
    '5-day refund if a fault stays unfixed',
    '24/7 support on WhatsApp',
  ];

  return (
    <article className={`plan-row${highlighted ? ' plan-row--star' : ''}`} aria-label={`${duration.label} plan, ${screensLabel(devices)}`}>
      {badge ? <span className="plan-row__badge">{badge}</span> : <span className="plan-row__badge plan-row__badge--none" aria-hidden="true">&nbsp;</span>}
      <div className="plan-row__head">
        <H className="plan-row__name">{duration.label}</H>
        <span className="plan-row__screens"><Icon name={devices > 1 ? 'screens' : 'tv'} /> {screensLabel(devices)} together</span>
      </div>
      <div className="plan-row__money">
        <div className="plan-row__price">
          <span className="plan-row__amount">{formatted ?? 'On request'}</span>
          {discount && <s className="plan-row__was">{formatMoney(discount.compareAt)}</s>}
        </div>
        {perMonth && <p className="plan-row__pm"><strong>{perMonth}</strong> a month, paid once for {duration.months} months</p>}
        <div className="plan-row__tags">
          {discount && <span className="tag tag--warm">10% off, save {formatMoney(discount.saved)}</span>}
          {saving ? <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span> : <span className="tag">Smallest upfront payment</span>}
        </div>
      </div>
      <ul className="plan-row__perks">
        {perks.map((t) => (
          <li key={t}><Icon name="check" /> {t}</li>
        ))}
      </ul>
      <div className="plan-row__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Get {duration.label}<span className="sr-only"> for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
        </a>
        <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="plan-row__order">
          Order with the form<span className="sr-only"> for {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/** Three plan cards side by side (3, 6, 12 months) with a 1/2/3 screens switch above. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [switching, setSwitching] = useState(false);
  const durations = activeDurations();
    useUrlSync(syncUrl, devices, setDevices);

  const change = (n) => {
    if (n === devices) return;
    setSwitching(true);
    setTimeout(() => {
      setDevices(n);
      setSwitching(false);
    }, 140);
  };

  return (
    <div className="rows-wrap">
      <div className="rows-switch">
        <span className="rows-switch__label"><Icon name="screens" /> Prices for</span>
        <Segmented
          name="plan-screens"
          label="Prices for"
          value={devices}
          onChange={change}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Prices shown for {screensLabel(devices)}.</p>
      <div className={`plan-rows${switching ? ' is-switching' : ''}`}>
        {durations.map((d) => (
          <PlanRow
            key={d.id}
            duration={d}
            devices={devices}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
    </div>
  );
}
