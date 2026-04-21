'use client';

/**
 * MarketCard
 *
 * The compact "calling card" for each market in the weekend grid.
 *
 * New touches:
 *   • "Verified" stamp — a small honest note at the top of every card
 *     so readers can see our info is fresh.
 *   • "Live chatter" badge — lights up if Reddit is talking about this
 *     market right now, prompting the reader to dig into the detail
 *     page for sources.
 *   • "New in Town" — only when `isNewInTown` is true (latest
 *     `almanack_listed_at` in the index), not a vibe tag.
 */

import { Market } from '@/lib/types';
import { getMarketDayHours } from '@/lib/helpers/weekend';
import MarketHeroImage from './MarketHeroImage';

interface MarketCardProps {
  market: Market;
  dayName: string;
  isToday?: boolean;
  fetchedAt?: string | null;
  redditMentions?: number;
  /** From `getNewInTownIds` — not the old vibe tag “new”. */
  isNewInTown?: boolean;
}

function timeAgo(iso?: string | null): string {
  if (!iso) return '—';
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return `${days}d ago`;
}

export default function MarketCard({
  market,
  dayName,
  isToday,
  fetchedAt,
  redditMentions = 0,
  isNewInTown = false,
}: MarketCardProps) {
  const hours = getMarketDayHours(market, dayName);
  const verifiedLabel = timeAgo(
    fetchedAt ?? market.last_verified_timestamp
  );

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

      {isNewInTown && (
        <div className="absolute -top-2 left-4 z-10 bg-accent text-accent-foreground px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.2em]">
          New in Town
        </div>
      )}

      <MarketHeroImage market={market} variant="card" />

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
            {market.vibe_tags.slice(0, 3)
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

        {/* verified + live chatter line */}
        <div className="mt-3 flex items-center justify-between gap-2 text-[9px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
          <span
            title={
              fetchedAt
                ? `Last refreshed ${new Date(fetchedAt).toLocaleString('en-GB', { timeZone: 'Europe/Berlin' })}`
                : 'Seed data'
            }
          >
            ✓ Verified {verifiedLabel}
          </span>
          {redditMentions > 0 && (
            <span className="inline-flex items-center gap-1 text-accent">
              <span className="w-1 h-1 bg-accent animate-live" />
              {redditMentions} live
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
