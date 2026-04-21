'use client';

/**
 * MarketHeroImage
 *
 * Shows a single editorial photo per market. Images are always from
 * Wikimedia Commons with a direct link to the file page (photographer +
 * license). We do not scrape Google Images or hotlink random blogs.
 */

import { Market } from '@/lib/types';

interface MarketHeroImageProps {
  market: Market;
  variant?: 'detail' | 'card';
}

export default function MarketHeroImage({
  market,
  variant = 'detail',
}: MarketHeroImageProps) {
  const hi = market.hero_image;
  if (!hi) return null;

  if (variant === 'card') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hi.url}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute bottom-1 right-1 rounded bg-background/85 px-1.5 py-0.5 text-[8px] font-mono uppercase tracking-wider text-muted-foreground">
          Commons
        </span>
      </div>
    );
  }

  return (
    <figure className="overflow-hidden border border-border bg-card">
      <div className="relative aspect-[21/9] max-h-[min(48vh,400px)] w-full min-h-[200px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hi.url}
          alt={market.name}
          className="h-full w-full object-cover object-center"
          loading="eager"
        />
      </div>
      <figcaption className="flex flex-col gap-2 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] font-mono leading-snug text-muted-foreground">
          {hi.caption}
        </p>
        <a
          href={hi.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-[10px] font-mono uppercase tracking-[0.2em] text-accent hover:underline"
        >
          Wikimedia file &amp; license ↗
        </a>
      </figcaption>
    </figure>
  );
}
