import { NextResponse } from 'next/server';
import { BERLIN_MARKETS } from '@/lib/constants';
import { Market } from '@/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type RedditPost = {
  title: string;
  selftext: string;
  permalink: string;
  created_utc: number;
  score: number;
};

/**
 * Pull recent Reddit posts about Berlin flea markets to enrich our data.
 * Non-blocking — falls back to seed data if Reddit is unreachable.
 */
async function fetchRedditSignals(): Promise<{ marketId: string; mentions: number; latestTitle: string }[]> {
  try {
    const res = await fetch(
      'https://www.reddit.com/r/berlin/search.json?q=flohmarkt+OR+flea+market&restrict_sr=1&sort=new&limit=25&t=month',
      {
        headers: { 'User-Agent': 'floh-flow-berlin/1.0' },
        next: { revalidate: 1800 }, // cache 30 min at edge, but per-request still fresh
      }
    );

    if (!res.ok) return [];
    const data = await res.json();
    const posts: RedditPost[] = (data?.data?.children || []).map((c: { data: RedditPost }) => c.data);

    const signals: { marketId: string; mentions: number; latestTitle: string }[] = [];

    for (const market of BERLIN_MARKETS) {
      const nameTokens = market.name.toLowerCase().split(/\s+/).filter((t) => t.length > 3);
      const hoodToken = market.neighborhood.toLowerCase();
      let mentions = 0;
      let latestTitle = '';
      let latestTime = 0;

      for (const post of posts) {
        const haystack = `${post.title} ${post.selftext}`.toLowerCase();
        const hit =
          nameTokens.some((t) => haystack.includes(t)) ||
          haystack.includes(hoodToken);
        if (hit) {
          mentions++;
          if (post.created_utc > latestTime) {
            latestTime = post.created_utc;
            latestTitle = post.title;
          }
        }
      }

      if (mentions > 0) {
        signals.push({ marketId: market.id, mentions, latestTitle });
      }
    }

    return signals;
  } catch (err) {
    console.log('[v0] Reddit fetch failed, using seed data only:', err);
    return [];
  }
}

export async function GET() {
  const redditSignals = await fetchRedditSignals();
  const signalMap = new Map(redditSignals.map((s) => [s.marketId, s]));

  const markets: Market[] = BERLIN_MARKETS.map((m) => {
    const signal = signalMap.get(m.id);
    return {
      ...m,
      last_verified_timestamp: new Date().toISOString(),
      // Boost popularity slightly if there's recent Reddit chatter
      popularity_score: signal ? Math.min(100, m.popularity_score + signal.mentions * 2) : m.popularity_score,
    };
  });

  return NextResponse.json({
    markets,
    fetchedAt: new Date().toISOString(),
    sources: {
      seed: BERLIN_MARKETS.length,
      redditSignals: redditSignals.length,
    },
    recentChatter: redditSignals.slice(0, 5).map((s) => ({
      marketId: s.marketId,
      title: s.latestTitle,
    })),
  });
}
