'use client';

import { Market } from '@/lib/types';
import { getMarketDayHours } from '@/lib/helpers/weekend';

interface MarketCardProps {
  market: Market;
  dayName: string;
  isToday?: boolean;
}

export default function MarketCard({ market, dayName, isToday }: MarketCardProps) {
  const hours = getMarketDayHours(market, dayName);
  const isNew = market.vibe_tags.includes('new');

  return (
    <article
      className={`relative border bg-card transition-colors hover:bg-secondary/30 ${
        isToday ? 'border-accent' : 'border-border'
      }`}
    >
      {/* corner flourishes */}
      <span className="pointer-events-none absolute -top-px -left-px w-2.5 h-2.5 border-t border-l border-accent" />
      <span className="pointer-events-none absolute -top-px -right-px w-2.5 h-2.5 border-t border-r border-accent" />
      <span className="pointer-events-none absolute -bottom-px -left-px w-2.5 h-2.5 border-b border-l border-accent" />
      <span className="pointer-events-none absolute -bottom-px -right-px w-2.5 h-2.5 border-b border-r border-accent" />

      {isNew && (
        <div className="absolute -top-2 left-4 bg-accent text-accent-foreground px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.2em]">
          New in Town
        </div>
      )}

      <div className="p-5">
        {/* neighborhood + price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {market.neighborhood}
          </span>
          <span className="font-mono text-[11px] text-accent tabular-nums">
            {market.price_level}
          </span>
        </div>

        {/* name */}
        <h3 className="font-serif text-xl md:text-[22px] font-medium leading-[1.1] text-foreground mb-3 tracking-tight text-balance">
          {market.name}
        </h3>

        {/* divider with flourish */}
        <div className="flex items-center gap-2 mb-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-accent text-[9px] leading-none">✦</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* hours */}
        <div className="flex items-baseline justify-between mb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {isToday ? 'Open Today' : 'Hours'}
          </span>
          <span className="font-mono text-base text-foreground tabular-nums">
            {hours}
          </span>
        </div>

        {/* vibes */}
        {market.vibe_tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {market.vibe_tags
              .filter((t) => t !== 'new')
              .slice(0, 3)
              .map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-wider text-muted-foreground border border-border px-1.5 py-0.5"
                >
                  {tag.replace(/-/g, ' ')}
                </span>
              ))}
          </div>
        )}

        {/* footer: popularity bar */}
        <div className="flex items-center gap-2 pt-3 border-t border-border/60">
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground shrink-0">
            Buzz
          </span>
          <div className="flex-1 h-[2px] bg-muted relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-accent"
              style={{ width: `${market.popularity_score}%` }}
            />
          </div>
          <span className="font-mono text-[10px] text-muted-foreground tabular-nums shrink-0">
            {market.popularity_score}
          </span>
        </div>
      </div>
    </article>
  );
}
