'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Tivibridge mark: a bridge arch with a play triangle under it, on a solid azure rounded square.
 * Same drawing as public/brand/tivibridge-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="ls-logo__mark">
      <rect width="64" height="64" rx="14" fill="#4aa8ff" />
      <path d="M12 46C12 22 52 22 52 46" fill="none" stroke="#06121f" strokeWidth="5" strokeLinecap="round" />
      <rect x="8" y="46" width="48" height="6" rx="3" fill="#06121f" />
      <path d="M28 31v13l11-6.5z" fill="#f2d05c" />
    </svg>
  );
}

/** Tivibridge logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="ls-logo" aria-label="Tivibridge, home" onClick={onClick}>
      <LogoMark />
      <span className="ls-logo__text">
        <span className="ls-logo__name">Tivi</span>
        <span className="ls-logo__sub">bridge</span>
      </span>
    </Link>
  );
}
