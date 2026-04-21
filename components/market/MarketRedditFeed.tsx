'use client';

/**
 * MarketRedditFeed
 *
 * "From Around the Web" — a focused stream of r/berlin threads that
 * mention this specific market. Every item is clearly marked with its
 * source, its score, its age, and a link straight to the original post.
 *
 * This is the honest half of the "Live Feed" on the detail page:
 * Instagram handles the pretty pictures, Reddit handles the receipts.
 */

export type RedditFeedPost = {
  title: string;
  permalink: string;
  score: number;
  created_utc: number;
  comments?: number;
};

interface MarketRedditFeedProps {
  marketName: string;
  posts: RedditFeedPost[];
  loading?: boolean;
}

function timeAgo(created_utc: number): string {
  const mins = Math.round((Date.now() - created_utc * 1000) / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return `${days}d ago`;
}

export default function MarketRedditFeed({
  marketName,
  posts,
  loading,
}: MarketRedditFeedProps) {
  const searchUrl = `https://www.reddit.com/search?q=${encodeURIComponent(
    `"${marketName}"`
  )}&sort=new`;

  if (!loading && posts.length === 0) {
    return null;
  }

  return (
    <section className="border border-border bg-card p-5">
      <header className="flex items-center justify-between mb-4 gap-3">
        <div>
          <h2 className="font-serif text-xl text-foreground leading-tight">
            From Around the Web
          </h2>
          <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mt-1">
            Reddit · matched mentions
          </p>
        </div>
        <a
          href={searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-mono uppercase tracking-widest text-accent hover:underline shrink-0"
        >
          All mentions ↗
        </a>
      </header>

      {loading && (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-12 bg-secondary/50 animate-pulse border border-border"
            />
          ))}
        </div>
      )}

      {!loading && posts.length > 0 && (
        <ul className="divide-y divide-border/60">
          {posts.map((p) => (
            <li key={p.permalink} className="py-3 first:pt-0 last:pb-0">
              <a
                href={p.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <p className="text-sm text-foreground leading-snug group-hover:text-accent transition-colors">
                  {p.title}
                  <span className="text-accent/70 ml-1.5 text-xs">↗</span>
                </p>
                <div className="mt-1.5 flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground">
                  <span>▲ {p.score}</span>
                  {typeof p.comments === 'number' && (
                    <span>💬 {p.comments}</span>
                  )}
                  <span>{timeAgo(p.created_utc)}</span>
                  <span className="text-border">·</span>
                  <span className="truncate">reddit.com</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
