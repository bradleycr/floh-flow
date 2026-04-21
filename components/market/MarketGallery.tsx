'use client';

/**
 * MarketGallery
 *
 * The Instagram half of the "Live Feed" on a market's detail page.
 *
 * Design choices:
 *   • If we have no real Instagram API data, we render nothing.
 *   • No placeholders, no mock tiles, no "pretend live" content.
 *   • If a real image fails to load, we quietly drop it.
 */

import { useEffect, useState } from 'react';

type GalleryPost = {
  id: string;
  instagram_post_id: string;
  image_url: string;
  source_url?: string;
  caption: string;
  posted_at: string;
  likes: number;
  mock?: boolean;
};

interface MarketGalleryProps {
  marketHandle?: string;
  marketId: string;
}

export default function MarketGallery({ marketHandle }: MarketGalleryProps) {
  const [posts, setPosts] = useState<GalleryPost[]>([]);
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);

  useEffect(() => {
    if (!marketHandle) {
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    const fetchPosts = async () => {
      try {
        setIsLoading(true);

        const response = await fetch(
          `/api/instagram/${encodeURIComponent(marketHandle)}`
        );
        const result = await response.json();

        if (cancelled) return;

        if (result.success) {
          setPosts(result.data || []);
          setIsAvailable(true);
        } else {
          setPosts([]);
          setIsAvailable(false);
        }
      } catch (err) {
        if (cancelled) return;
        console.error('[gallery] failed:', err);
        setPosts([]);
        setIsAvailable(false);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchPosts();
    return () => {
      cancelled = true;
    };
  }, [marketHandle]);

  if (!marketHandle) return null;

  const visible = posts.filter((p) => !hiddenIds.has(p.id));
  if (!isLoading && (!isAvailable || visible.length === 0)) return null;

  return (
    <section className="border border-border bg-card p-5">
      <header className="flex items-center justify-between mb-4 gap-3">
        <div>
          <h2 className="font-serif text-xl text-foreground leading-tight">
            Live Feed
          </h2>
          <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mt-1">
            Instagram · @{marketHandle}
          </p>
        </div>
        <a
          href={`https://instagram.com/${marketHandle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-mono uppercase tracking-widest text-accent hover:underline shrink-0"
        >
          View on Instagram ↗
        </a>
      </header>

      {isLoading && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="aspect-square bg-secondary animate-pulse border border-border"
            />
          ))}
        </div>
      )}

      {!isLoading && visible.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {visible.map((post) => (
            <a
              key={post.id}
              href={
                post.source_url ?? `https://instagram.com/${marketHandle}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden border border-border hover:border-accent transition-colors block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image_url}
                alt={post.caption}
                loading="lazy"
                onError={() => {
                  setHiddenIds((prev) => {
                    const next = new Set(prev);
                    next.add(post.id);
                    return next;
                  });
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />

              <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[10px] text-white/90 line-clamp-2 leading-snug">
                  {post.caption}
                </p>
                <p className="text-[9px] text-white/60 font-mono mt-1 tabular-nums">
                  ♥ {post.likes}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}

      {!isLoading && visible.length > 0 && (
        <p className="mt-4 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground/80">
          {visible.length} recent · updated{' '}
          {new Date().toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Europe/Berlin',
          })}
        </p>
      )}
    </section>
  );
}
