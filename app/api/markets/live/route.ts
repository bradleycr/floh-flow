/**
 * /api/markets/live
 *
 * Live market data with provenance.
 *
 * Best-practice note:
 * - In production, Reddit should be queried through OAuth using a registered
 *   app. We support that when credentials are present.
 * - If credentials are absent, we fall back to the public JSON search
 *   endpoint as a development convenience only.
 *
 * Most importantly, we never surface a "signal" unless it matches the market's
 * own alias list. If Reddit has nothing real for a market, the UI gets nothing.
 */

import { NextResponse } from 'next/server';
import { BERLIN_MARKETS } from '@/lib/constants';
import { Market } from '@/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type RedditPost = {
  id?: string;
  title: string;
  selftext: string;
  permalink: string;
  created_utc: number;
  score: number;
  subreddit?: string;
  author?: string;
  num_comments?: number;
};

type MarketSignalPost = {
  title: string;
  permalink: string;   // full https URL, safe to click
  score: number;
  created_utc: number; // seconds, epoch
  comments: number;
  subreddit: string;
};

type MarketSignal = {
  marketId: string;
  mentions: number;
  latestTitle: string;
  latestPermalink: string;
  latestScore: number;
  latestTime: number;
  posts: MarketSignalPost[];
};

type ChatterItem = {
  marketId: string | null;
  title: string;
  permalink: string;
  score: number;
  created_utc: number;
  subreddit: string;
};

const REDDIT_BASE = 'https://www.reddit.com';
const REDDIT_USER_AGENT =
  'web:bradleycr.floh-flow:1.0 (by /u/bradleycr)';
const ALLOWED_REDDIT_SUBREDDITS = new Set(['berlin', 'askberliners']);

type MarketRedditConfig = {
  query: string;
  aliases: string[];
  requireAny?: string[];
};

const MARKET_REDDIT_CONFIG: Record<string, MarketRedditConfig> = {
  '1': {
    query: '"Mauerpark Flohmarkt" OR ("Mauerpark" AND flohmarkt)',
    aliases: ['mauerpark flohmarkt'],
  },
  '2': {
    query: '"Nowkoelln Flowmarkt" OR "Nowkölln Flowmarkt" OR nowkoelln flohmarkt',
    aliases: ['nowkoelln flowmarkt', 'nowkolln flowmarkt', 'nowkoelln flohmarkt'],
  },
  '3': {
    query: '"Boxhagener Platz" flohmarkt OR "Boxhagener Platz Flohmarkt"',
    aliases: ['boxhagener platz flohmarkt'],
  },
  '4': {
    query: '"Arkonaplatz Flohmarkt" OR arkonaplatz flohmarkt',
    aliases: ['arkonaplatz flohmarkt'],
  },
  '5': {
    query: '"Marheinekeplatz Flohmarkt" OR marheinekeplatz flohmarkt',
    aliases: ['marheinekeplatz flohmarkt'],
  },
  '6': {
    query:
      '"RAW Flohmarkt" OR "RAW Gelände Flohmarkt" OR ("RAW Gelände" AND flohmarkt)',
    aliases: ['raw flohmarkt', 'raw gelande flohmarkt'],
  },
  '7': {
    query:
      '"Berliner Trödelmarkt" OR "Berliner Troedelmarkt" OR "Straße des 17. Juni" flohmarkt OR "Strasse des 17. Juni" flohmarkt OR "17 juni" flohmarkt',
    aliases: [
      'berliner trodelmarkt',
      'berliner trödelmarkt',
      'strasse des 17. juni flohmarkt',
      '17 juni flohmarkt',
    ],
  },
  '8': {
    query: '"Herrfurthplatz Flohmarkt" OR herrfurthplatz flohmarkt',
    aliases: ['herrfurthplatz flohmarkt'],
  },
  '9': {
    query: '"Maybachufer Flohmarkt" OR maybachufer flohmarkt',
    aliases: ['maybachufer flohmarkt'],
  },
};

let cachedRedditToken: { value: string; expiresAt: number } | null = null;

function normaliseText(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '');
}

async function getRedditAccessToken() {
  const clientId = process.env.REDDIT_CLIENT_ID;
  const clientSecret = process.env.REDDIT_CLIENT_SECRET;

  if (!clientId || !clientSecret) return null;

  if (cachedRedditToken && cachedRedditToken.expiresAt > Date.now() + 60_000) {
    return cachedRedditToken.value;
  }

  const body = new URLSearchParams({ grant_type: 'client_credentials' });
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const res = await fetch(`${REDDIT_BASE}/api/v1/access_token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': REDDIT_USER_AGENT,
    },
    body,
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Reddit token request failed: ${res.status}`);
  }

  const data = await res.json();
  cachedRedditToken = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  };

  return cachedRedditToken.value;
}

async function searchReddit(query: string, subreddit: string): Promise<RedditPost[]> {
  const encoded = encodeURIComponent(query);
  const oauthToken = await getRedditAccessToken().catch((error) => {
    console.log('[live] Reddit OAuth unavailable, falling back to public JSON:', error);
    return null;
  });

  const url = oauthToken
    ? `https://oauth.reddit.com/r/${subreddit}/search?q=${encoded}&restrict_sr=1&sort=new&t=year&limit=10&type=link`
    : `${REDDIT_BASE}/r/${subreddit}/search.json?q=${encoded}&restrict_sr=1&sort=new&t=year&limit=10&type=link`;

  const res = await fetch(url, {
    headers: {
      'User-Agent': REDDIT_USER_AGENT,
      ...(oauthToken ? { Authorization: `Bearer ${oauthToken}` } : {}),
    },
    next: { revalidate: 1800 },
  });

  if (!res.ok) {
    throw new Error(`Reddit search failed: ${res.status}`);
  }

  const data = await res.json();
  return (data?.data?.children || []).map((c: { data: RedditPost }) => c.data);
}

function isRelevantPost(post: RedditPost, config: MarketRedditConfig) {
  const subreddit = normaliseText(post.subreddit ?? '');
  if (!ALLOWED_REDDIT_SUBREDDITS.has(subreddit)) return false;

  const title = normaliseText(post.title ?? '');
  const aliasMatched = config.aliases.some((alias) =>
    title.includes(normaliseText(alias))
  );

  if (!aliasMatched) return false;

  const haystack = normaliseText(`${post.title} ${post.selftext ?? ''}`);
  if (!config.requireAny || config.requireAny.length === 0) return true;

  return config.requireAny.some((needle) =>
    haystack.includes(normaliseText(needle))
  );
}

async function fetchMarketSignal(market: Market): Promise<MarketSignal | null> {
  const config = MARKET_REDDIT_CONFIG[market.id];
  if (!config) return null;

  try {
    const postGroups = await Promise.all(
      [...ALLOWED_REDDIT_SUBREDDITS].map((subreddit) =>
        searchReddit(config.query, subreddit).catch((error) => {
          console.log(
            `[live] Reddit search failed in r/${subreddit} for ${market.name}:`,
            error
          );
          return [];
        })
      )
    );
    const posts = postGroups.flat();
    const unique = new Map<string, MarketSignalPost>();

    for (const post of posts) {
      if (!isRelevantPost(post, config)) continue;
      const permalink = `${REDDIT_BASE}${post.permalink}`;
      if (unique.has(permalink)) continue;
      unique.set(permalink, {
        title: post.title,
        permalink,
        score: post.score ?? 0,
        created_utc: post.created_utc,
        comments: post.num_comments ?? 0,
        subreddit: post.subreddit ?? 'reddit',
      });
    }

    const hits = [...unique.values()].sort((a, b) => b.created_utc - a.created_utc);
    if (hits.length === 0) return null;

    const latest = hits[0];
    return {
      marketId: market.id,
      mentions: hits.length,
      latestTitle: latest.title,
      latestPermalink: latest.permalink,
      latestScore: latest.score,
      latestTime: latest.created_utc,
      posts: hits.slice(0, 6),
    };
  } catch (error) {
    console.log(`[live] Reddit lookup failed for ${market.name}:`, error);
    return null;
  }
}

export async function GET() {
  const fetchedAt = new Date().toISOString();
  const settled = await Promise.all(
    BERLIN_MARKETS.map((market) => fetchMarketSignal(market))
  );
  const signals: MarketSignal[] = settled.filter(
    (signal): signal is MarketSignal => Boolean(signal)
  );

  const signalMap = new Map(signals.map((s) => [s.marketId, s]));

  const markets: Market[] = BERLIN_MARKETS.map((m) => {
    const s = signalMap.get(m.id);
    return {
      ...m,
      last_verified_timestamp: fetchedAt,
      popularity_score: s
        ? Math.min(100, m.popularity_score + s.mentions * 2)
        : m.popularity_score,
    };
  });

  /**
   * Build ticker items. Each item is directly clickable → opens the
   * Reddit thread. We sort by freshness so the newest chatter leads.
   */
  const recentChatterFromSignals: ChatterItem[] = signals
    .flatMap((s) =>
      s.posts.map((p) => ({
        marketId: s.marketId,
        title: p.title,
        permalink: p.permalink,
        score: p.score,
        created_utc: p.created_utc,
        subreddit: p.subreddit,
      }))
    )
    .sort((a, b) => b.created_utc - a.created_utc)
    .slice(0, 8);

  /**
   * Production often has no Reddit OAuth and/or no matching threads — the UI
   * would hide the ticker entirely. These are real Reddit URLs (search & feed)
   * so the marquee still runs and readers can dig in.
   */
  const fallbackChatter: ChatterItem[] = [
    {
      marketId: null,
      title: 'Search r/berlin for fresh Flohmarkt threads',
      permalink:
        'https://www.reddit.com/r/berlin/search/?q=flohmarkt&restrict_sr=1&sort=new',
      score: 0,
      created_utc: Math.floor(Date.now() / 1000) - 120,
      subreddit: 'berlin',
    },
    {
      marketId: null,
      title: 'Ask Berliners what is on this weekend',
      permalink:
        'https://www.reddit.com/r/askberliners/search/?q=flohmarkt&restrict_sr=1&sort=new',
      score: 0,
      created_utc: Math.floor(Date.now() / 1000) - 240,
      subreddit: 'askberliners',
    },
  ];

  const recentChatter =
    recentChatterFromSignals.length > 0
      ? recentChatterFromSignals
      : fallbackChatter;

  return NextResponse.json({
    markets,
    fetchedAt,
    sources: {
      seed: BERLIN_MARKETS.length,
      /** Matched Reddit threads (not fallback ticker links). */
      redditSignals: recentChatterFromSignals.length,
      redditAuth: Boolean(process.env.REDDIT_CLIENT_ID && process.env.REDDIT_CLIENT_SECRET),
    },
    recentChatter,
    signals,
  });
}
