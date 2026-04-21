'use client';

/**
 * MarketDetailClient
 *
 * Thin client wrapper around <MarketDetail>. Its only jobs are:
 *
 *   1. Pull fresh signals from /api/markets/live so the detail page
 *      shows this market's live Reddit chatter + verified timestamp.
 *   2. Host the check-in modal so the underlying detail component
 *      can stay presentational.
 */

import { useEffect, useState, useMemo } from 'react';
import MarketDetail from '@/components/market/MarketDetail';
import CheckInModal from '@/components/market/CheckInModal';
import { RedditFeedPost } from '@/components/market/MarketRedditFeed';
import { Market } from '@/lib/types';
import { BERLIN_MARKETS } from '@/lib/constants';
import { getNewInTownIds } from '@/lib/helpers/new-in-town';

interface MarketDetailClientProps {
  market: Market;
}

type Signal = {
  marketId: string;
  mentions: number;
  posts: RedditFeedPost[];
};

type LiveResponse = {
  fetchedAt: string;
  signals: Signal[];
};

export default function MarketDetailClient({ market }: MarketDetailClientProps) {
  const newInTownIds = useMemo(() => getNewInTownIds(BERLIN_MARKETS), []);

  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [redditPosts, setRedditPosts] = useState<RedditFeedPost[]>([]);
  const [redditLoading, setRedditLoading] = useState(true);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch('/api/markets/live', { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: LiveResponse = await res.json();
        if (cancelled) return;

        setFetchedAt(data.fetchedAt);
        const mine = data.signals.find((s) => s.marketId === market.id);
        setRedditPosts(mine?.posts ?? []);
      } catch (err) {
        console.log('[detail] live fetch failed:', err);
      } finally {
        if (!cancelled) setRedditLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [market.id]);

  const handleCheckIn = async (data: {
    crowd_level: 'low' | 'medium' | 'high';
    price_level: '$' | '$$' | '$$$';
    rating: number;
  }) => {
    setIsSubmitting(true);
    try {
      await fetch('/api/check-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ market_id: market.id, ...data }),
      });
      setShowCheckInModal(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <MarketDetail
        market={market}
        onCheckIn={() => setShowCheckInModal(true)}
        redditPosts={redditPosts}
        redditLoading={redditLoading}
        fetchedAt={fetchedAt}
        isNewInTown={newInTownIds.has(market.id)}
      />

      {showCheckInModal && (
        <CheckInModal
          marketName={market.name}
          onClose={() => setShowCheckInModal(false)}
          onSubmit={handleCheckIn}
          isLoading={isSubmitting}
        />
      )}
    </>
  );
}
