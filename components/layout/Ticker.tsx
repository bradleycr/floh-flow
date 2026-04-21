'use client';

/**
 * Ticker
 *
 * The little scrolling news reel at the top of the homepage.
 *
 * Each item is a real Reddit thread about a Berlin flea market —
 * clicking one opens the source in a new tab so readers can always
 * verify what's being said. The ticker quietly pauses on hover so you
 * can actually read (and click) the headline under your cursor.
 *
 * If there is no verified chatter, we render nothing at all.
 */

import Link from 'next/link';

export type TickerItem = {
  title: string;
  permalink: string;
  subreddit: string;
  score?: number;
  created_utc?: number;
};

interface TickerProps {
  items: TickerItem[];
}

function formatRelative(created_utc?: number): string {
  if (!created_utc) return '';
  const diffMs = Date.now() - created_utc * 1000;
  const mins = Math.round(diffMs / 60000);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.round(hrs / 24);
  return `${days}d`;
}

export default function Ticker({ items }: TickerProps) {
  if (items.length === 0) {
    return null;
  }

  const list = items;
  /**
   * We render the list twice, back-to-back. The CSS marquee translates
   * the full track by -50%, which produces a seamless loop because the
   * second half begins exactly where the first half ends.
   */
  const loop = [...list, ...list];

  return (
    <div className="group relative border-b border-border bg-secondary/30 overflow-hidden">
      {/* Label gutter on the left — explains what you're looking at. */}
      <div className="absolute inset-y-0 left-0 z-10 hidden sm:flex items-center pl-3 pr-4 bg-gradient-to-r from-background via-background to-transparent">
        <Link
          href="https://www.reddit.com/search?q=berlin%20flohmarkt&sort=new"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[9px] font-mono uppercase tracking-[0.25em] text-accent hover:underline"
          title="What is this? Open the underlying Reddit search."
        >
          <span className="mr-1.5">◉</span> Live · Reddit
        </Link>
      </div>

      <div
        className="flex whitespace-nowrap py-2 animate-marquee group-hover:[animation-play-state:paused]"
        role="marquee"
        aria-label="Live flea market chatter from Reddit"
      >
        {loop.map((item, i) => (
          <Link
            key={`${item.permalink}-${i}`}
            href={item.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mx-6 shrink-0 hover:text-foreground transition-colors"
            title={item.title}
          >
            <span className="text-accent mr-2">◈</span>
            {item.subreddit.startsWith('r/') ? item.subreddit : `r/${item.subreddit}`}
            {item.created_utc && (
              <span className="text-border mx-1.5">·</span>
            )}
            {item.created_utc && (
              <span className="text-muted-foreground/80">
                {formatRelative(item.created_utc)}
              </span>
            )}
            <span className="text-border mx-1.5">—</span>
            <span className="normal-case tracking-normal">
              {item.title.length > 100
                ? `${item.title.slice(0, 100)}…`
                : item.title}
            </span>
            <span className="text-accent/70 ml-2">↗</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
