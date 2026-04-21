'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import MarketCard from '@/components/market/MarketCard';
import { Market } from '@/lib/types';
import { BERLIN_MARKETS } from '@/lib/constants';
import { getUpcomingWeekend, getMarketsForDay } from '@/lib/helpers/weekend';

type LiveData = {
  markets: Market[];
  fetchedAt: string;
  sources?: { seed: number; redditSignals: number };
  recentChatter?: { marketId: string; title: string }[];
};

export default function Home() {
  const [markets, setMarkets] = useState<Market[]>(BERLIN_MARKETS);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [redditCount, setRedditCount] = useState(0);
  const [chatter, setChatter] = useState<{ marketId: string; title: string }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadLive = async () => {
      try {
        const res = await fetch('/api/markets/live', { cache: 'no-store' });
        if (res.ok) {
          const data: LiveData = await res.json();
          setMarkets(data.markets);
          setFetchedAt(data.fetchedAt);
          setRedditCount(data.sources?.redditSignals || 0);
          setChatter(data.recentChatter || []);
        }
      } catch (err) {
        console.log('[v0] live fetch failed', err);
      }
      setIsLoading(false);
    };
    loadLive();
  }, []);

  const weekend = getUpcomingWeekend();
  const thisWeekendIds = new Set<string>();
  weekend.forEach((d) =>
    getMarketsForDay(markets, d.name).forEach((m) => thisWeekendIds.add(m.id))
  );
  const otherMarkets = markets.filter((m) => !thisWeekendIds.has(m.id));

  const totalWeekendOpen = weekend.reduce(
    (sum, d) => sum + getMarketsForDay(markets, d.name).length,
    0
  );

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

      {/* Live Reddit marquee */}
      {chatter.length > 0 && (
        <div className="border-b border-border bg-secondary/30 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee py-2">
            {[...chatter, ...chatter].map((c, i) => (
              <span
                key={i}
                className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mx-6 shrink-0"
              >
                <span className="text-accent mr-2">◈</span>
                r/berlin &mdash; {c.title.slice(0, 90)}
              </span>
            ))}
          </div>
        </div>
      )}

      <main className="container mx-auto px-4 py-10 max-w-4xl">
        {/* Hero */}
        <section className="mb-12 text-center">
          <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-5">
            Anno MMXXVI &mdash; Volume I
          </div>

          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent text-base">✦</span>
            <div className="h-px w-12 bg-accent" />
          </div>

          <h2 className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-foreground leading-[0.95] mb-4 text-balance">
            This Weekend <span className="italic font-light text-accent">in Berlin</span>
          </h2>

          <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed text-pretty">
            {isLoading
              ? 'Summoning the latest tidings from across the city...'
              : `${totalWeekendOpen} markets will unfurl their wares across ${weekend.length} ${
                  weekend.length === 1 ? 'day' : 'days'
                }.`}
          </p>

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
            const dayMarkets = getMarketsForDay(markets, day.name);
            if (dayMarkets.length === 0) return null;

            return (
              <section key={day.name}>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {dayMarkets.map((market) => (
                    <Link
                      key={`${day.name}-${market.id}`}
                      href={`/markets/${market.id}`}
                      className="block hover:-translate-y-0.5 transition-transform"
                    >
                      <MarketCard
                        market={market}
                        dayName={day.name}
                        isToday={day.isToday}
                      />
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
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
                Not open this weekend
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 opacity-70">
              {otherMarkets.map((m) => {
                const firstDay = Object.keys(m.weekly_schedule)[0];
                return (
                  <Link key={m.id} href={`/markets/${m.id}`} className="block">
                    <MarketCard market={m} dayName={firstDay} />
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
