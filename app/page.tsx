'use client';

/**
 * Home
 *
 * The almanack's front page. It does three things well:
 *   1. Pulls a freshly-built "live" payload that blends seed data with
 *      Reddit chatter.
 *   2. Splits markets into "this weekend" vs. "weekday-only" sections.
 *   3. Hands each MarketCard the context it needs to be honest about
 *      its recency and any live mentions.
 *
 * The scrolling Ticker at the very top is now a real set of clickable
 * Reddit threads — readers can trace every headline back to its source.
 */

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Ticker, { TickerItem } from '@/components/layout/Ticker';
import MarketCard from '@/components/market/MarketCard';
import { Market } from '@/lib/types';
import { BERLIN_MARKETS } from '@/lib/constants';
import { getUpcomingWeekend } from '@/lib/helpers/weekend';
import { getMarketsForCalendarDay } from '@/lib/helpers/schedule';
import { getNewInTownIds } from '@/lib/helpers/new-in-town';

type Signal = {
  marketId: string;
  mentions: number;
};

type LiveData = {
  markets: Market[];
  fetchedAt: string;
  sources?: { seed: number; redditSignals: number };
  recentChatter?: TickerItem[];
  signals?: Signal[];
};

export default function Home() {
  const [markets, setMarkets] = useState<Market[]>(BERLIN_MARKETS);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [redditCount, setRedditCount] = useState(0);
  const [chatter, setChatter] = useState<TickerItem[]>([]);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  /** 0 = this weekend (Volume I), 1 = the following weekend (Volume II). */
  const [weekendOffset, setWeekendOffset] = useState(0);
  const skipVolumeScrollRef = useRef(true);

  useEffect(() => {
    if (skipVolumeScrollRef.current) {
      skipVolumeScrollRef.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [weekendOffset]);

  useEffect(() => {
    let cancelled = false;

    const loadLive = async () => {
      try {
        const res = await fetch('/api/markets/live', { cache: 'no-store' });
        if (res.ok) {
          const data: LiveData = await res.json();
          if (cancelled) return;
          setMarkets(data.markets);
          setFetchedAt(data.fetchedAt);
          setRedditCount(data.sources?.redditSignals ?? 0);
          setChatter(data.recentChatter ?? []);
          setSignals(data.signals ?? []);
        }
      } catch (err) {
        console.log('[home] live fetch failed', err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    loadLive();

    return () => {
      cancelled = true;
    };
  }, []);

  const mentionsByMarketId = useMemo(() => {
    const m = new Map<string, number>();
    for (const s of signals) m.set(s.marketId, s.mentions);
    return m;
  }, [signals]);

  /** Venues with the latest `almanack_listed_at` — editorial “new to this index”. */
  const newInTownIds = useMemo(() => getNewInTownIds(markets), [markets]);

  const weekend = getUpcomingWeekend(weekendOffset);
  const thisWeekendIds = new Set<string>();
  weekend.forEach((d) =>
    getMarketsForCalendarDay(markets, d.name, d.date).forEach((m) =>
      thisWeekendIds.add(m.id)
    )
  );
  const otherMarkets = markets.filter((m) => !thisWeekendIds.has(m.id));

  /** Unique venues (a market that runs Sat+Sun counts once). */
  const uniqueWeekendMarketCount = thisWeekendIds.size;

  const fetchedLabel = fetchedAt
    ? new Date(fetchedAt).toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/Berlin',
      })
    : '—';

  return (
    <div className="min-h-screen bg-background texture-parchment">
      <Header />

      <Ticker items={chatter} />

      <main className="container mx-auto px-4 py-10 max-w-4xl">
        {/* Hero */}
        <section className="mb-12 text-center">
          <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">
            Anno MMXXVI &mdash; Weekend almanack &middot; Volume{' '}
            {weekendOffset === 0 ? 'I' : 'II'}
          </div>

          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent text-base">✦</span>
            <div className="h-px w-12 bg-accent" />
          </div>

          <h2 className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-foreground leading-[0.95] mb-4 text-balance">
            {weekendOffset === 0 ? 'This Weekend' : 'Next Weekend'}{' '}
            <span className="italic font-light text-accent">in Berlin</span>
          </h2>

          <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed text-pretty">
            {isLoading
              ? 'Summoning the latest tidings from across the city...'
              : `${uniqueWeekendMarketCount} ${
                  uniqueWeekendMarketCount === 1 ? 'market' : 'markets'
                } across this Saturday & Sunday${
                  weekendOffset === 1 ? ' — the following weekend' : ''
                }.`}
          </p>
          {!isLoading && (
            <p className="text-[11px] text-muted-foreground/85 max-w-lg mx-auto mt-3 leading-snug">
              Counts use Berlin dates, typical weekly hours, seasonal windows, and known one-off
              closures — always confirm on the organiser before you go.
            </p>
          )}

          <div className="flex items-center justify-center gap-4 mt-5 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground flex-wrap">
            <span>Fetched {fetchedLabel}</span>
            <span className="text-border">|</span>
            <span>{redditCount} Reddit signals</span>
            <span className="text-border">|</span>
            <span>{markets.length} markets tracked</span>
          </div>
        </section>

        {/* Weekend days */}
        <div className="space-y-14">
          {weekend.map((day) => {
            const dayMarkets = getMarketsForCalendarDay(markets, day.name, day.date);

            return (
              <section key={day.dateKey}>
                <div className="flex items-end justify-between mb-6 gap-4 pb-3 border-b border-border">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-1">
                      {day.isToday ? 'Today' : day.dateLabel}
                    </div>
                    <h3 className="font-serif text-3xl md:text-5xl font-medium text-foreground tracking-tight leading-none flex items-center gap-3 flex-wrap">
                      {day.name}
                      {day.isToday && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-accent border border-accent px-2 py-1">
                          <span className="w-1 h-1 bg-accent animate-live" /> Live
                        </span>
                      )}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-serif text-4xl md:text-5xl text-accent leading-none tabular-nums">
                      {String(dayMarkets.length).padStart(2, '0')}
                    </div>
                    <div className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground mt-1">
                      Markets
                    </div>
                  </div>
                </div>

                {dayMarkets.length === 0 ? (
                  <p className="text-sm text-muted-foreground border border-dashed border-border px-4 py-6 text-center leading-relaxed">
                    No markets in the almanack for this {day.name.toLowerCase()} — seasonal breaks,
                    holidays, or one-off closures may apply. Try the other day or verify with
                    organisers.
                  </p>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {dayMarkets.map((market) => (
                    <Link
                      key={`${day.dateKey}-${market.id}`}
                      href={`/markets/${market.id}`}
                      className="block hover:-translate-y-0.5 transition-transform"
                    >
                      <MarketCard
                        market={market}
                        dayName={day.name}
                        isToday={day.isToday}
                        fetchedAt={fetchedAt}
                        redditMentions={mentionsByMarketId.get(market.id) ?? 0}
                        isNewInTown={newInTownIds.has(market.id)}
                      />
                    </Link>
                  ))}
                </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Optional: peek at the following weekend without cluttering the main view */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          {weekendOffset === 0 ? (
            <button
              type="button"
              onClick={() => setWeekendOffset(1)}
              className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground border border-border px-4 py-2 hover:bg-secondary/40 hover:text-foreground transition-colors"
            >
              Next weekend &mdash; Volume II →
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setWeekendOffset(0)}
              className="text-[11px] font-mono uppercase tracking-[0.2em] text-accent border border-accent/40 px-4 py-2 hover:bg-accent/10 transition-colors"
            >
              ← Back to this weekend (Volume I)
            </button>
          )}
        </div>

        {/* Other weekday-only markets */}
        {otherMarkets.length > 0 && (
          <section className="mt-20 pt-10 border-t border-border">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-3 mb-2">
                <div className="h-px w-8 bg-border" />
                <span className="text-muted-foreground text-xs">✦</span>
                <div className="h-px w-8 bg-border" />
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-medium text-foreground">
                Weekday Markets
              </h3>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mt-2">
                {weekendOffset === 0
                  ? 'Not open this Saturday & Sunday'
                  : 'Not open that Saturday & Sunday'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 opacity-70">
              {otherMarkets.map((m) => {
                const firstDay = Object.keys(m.weekly_schedule)[0];
                return (
                  <Link key={m.id} href={`/markets/${m.id}`} className="block">
                    <MarketCard
                      market={m}
                      dayName={firstDay}
                      fetchedAt={fetchedAt}
                      redditMentions={mentionsByMarketId.get(m.id) ?? 0}
                      isNewInTown={newInTownIds.has(m.id)}
                    />
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-24 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-border" />
            <span className="text-accent tracking-widest">✦ ✦ ✦</span>
            <div className="h-px w-16 bg-border" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            A Curated Almanack &mdash; Built in Berlin
          </p>
          <p className="text-[10px] font-mono text-muted-foreground/60 mt-2">
            Live signals via Reddit &middot; Official schedules &middot; Local chatter
          </p>
        </footer>
      </main>
    </div>
  );
}
