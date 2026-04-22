'use client';

/**
 * MarketDetail
 *
 * The full page for a single Berlin flea market. Composed of small,
 * focused sub-components so each concern is easy to reason about:
 *
 *   • Status + actions   → header with live open/closed + maps link
 *   • Map embed          → Google Maps iframe for location
 *   • Facts              → hours, price, popularity, Instagram handle
 *   • Tags               → category + vibe chips
 *   • Live Feed          → MarketGallery (Instagram) + MarketRedditFeed
 *   • Provenance         → MarketProvenance — every source we used
 */

import { Market } from '@/lib/types';
import {
  isMarketOpenNow,
  getNextMarketOpening,
  formatMarketHours,
} from '@/lib/helpers/market-status';
import {
  getHoursVerificationUrl,
  getHoursSourceLabel,
} from '@/lib/helpers/hours-source';
import { Button } from '@/components/ui/button';
import { STATUS_COLORS } from '@/lib/constants';
import MarketGallery from './MarketGallery';
import MarketRedditFeed, { RedditFeedPost } from './MarketRedditFeed';
import MarketProvenance from './MarketProvenance';
import MarketHeroImage from './MarketHeroImage';
import Link from 'next/link';

interface MarketDetailProps {
  market: Market;
  onCheckIn?: () => void;
  redditPosts?: RedditFeedPost[];
  redditLoading?: boolean;
  fetchedAt?: string | null;
  isNewInTown?: boolean;
}

export default function MarketDetail({
  market,
  onCheckIn,
  redditPosts = [],
  redditLoading = false,
  fetchedAt,
  isNewInTown = false,
}: MarketDetailProps) {
  const { isOpen, statusLabel, confidence } = isMarketOpenNow(market);
  const nextOpening = getNextMarketOpening(market);
  const statusColor = STATUS_COLORS[statusLabel];
  const hoursVerifyUrl = getHoursVerificationUrl(market);
  const hoursSourceLabel = getHoursSourceLabel(market);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">
              {market.neighborhood}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-2 tracking-tight text-balance flex flex-wrap items-center gap-3">
              {market.name}
              {isNewInTown && (
                <span className="inline-block align-middle bg-accent text-accent-foreground px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.2em] shrink-0">
                  New in Town
                </span>
              )}
            </h1>
            <div className="flex items-center gap-3 flex-wrap">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: statusColor }}
              />
              <span
                className="text-lg font-semibold"
                style={{ color: statusColor }}
              >
                {statusLabel.replace('_', ' ')}
              </span>
              <span className="text-sm text-muted-foreground capitalize">
                ({confidence} confidence)
              </span>
              <Button variant="outline" size="sm" className="h-8 text-xs" asChild>
                <a
                  href={hoursVerifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Cross-check hours on ${hoursSourceLabel}`}
                >
                  Verify hours ↗
                </a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3 max-w-xl leading-relaxed">
              Open/closed uses Europe/Berlin time and the schedule rules stored here
              (weekly, fortnightly, seasonal, etc.) — not a live feed from the organiser.
              Always confirm dates and exceptions on the source linked below.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2 shrink-0">
            {onCheckIn && (
              <Button onClick={onCheckIn} className="h-10">
                Check In
              </Button>
            )}
            <Button variant="outline" asChild className="h-10">
              <a
                href={
                  market.google_place_id
                    ? `https://www.google.com/maps/place/?q=place_id:${market.google_place_id}`
                    : `https://www.google.com/maps/search/${encodeURIComponent(
                        market.name + ' Berlin'
                      )}`
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Maps
              </a>
            </Button>
          </div>
        </div>
      </div>

      <MarketHeroImage market={market} variant="detail" />

      {/* Map embed */}
      <div className="w-full h-96 border border-border overflow-hidden bg-card">
        <iframe
          title={`Map of ${market.name}`}
          width="100%"
          height="100%"
          frameBorder="0"
          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2428.5!2d${market.longitude}!3d${market.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2z${market.latitude},${market.longitude}!5e0!3m2!1sen!2sde!4v123456`}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Operating hours */}
        <div className="bg-card border border-border p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h2 className="font-semibold text-foreground">Operating Hours</h2>
            <Button variant="outline" size="sm" className="h-8 shrink-0 text-xs" asChild>
              <a
                href={hoursVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source ↗
              </a>
            </Button>
          </div>
          <pre className="text-sm text-muted-foreground font-mono whitespace-pre-wrap break-words">
            {formatMarketHours(market)}
          </pre>

          {nextOpening && (
            <div className="mt-4 pt-4 border-t border-border space-y-2">
              <p className="text-xs text-muted-foreground font-semibold uppercase">
                {isOpen ? 'Next opening after today' : 'Next opening'}
              </p>
              <p className="text-base text-foreground font-medium leading-snug">
                {nextOpening.dateLabelLong}
              </p>
              <p className="text-sm font-mono text-muted-foreground">
                {nextOpening.hours} (Berlin time)
              </p>
              <p className="text-xs text-muted-foreground">
                Source:{' '}
                <a
                  href={nextOpening.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline-offset-2 hover:underline"
                >
                  {nextOpening.sourceHostname}
                </a>
              </p>
              {nextOpening.scheduleNote && (
                <p className="text-xs text-muted-foreground leading-relaxed border-l-2 border-border pl-3">
                  {nextOpening.scheduleNote}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Market info */}
        <div className="bg-card border border-border p-5">
          <h2 className="font-semibold text-foreground mb-3">
            About This Market
          </h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground font-semibold uppercase">
                Price Level
              </dt>
              <dd className="text-foreground">{market.price_level}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground font-semibold uppercase">
                Popularity
              </dt>
              <dd className="text-foreground">
                {market.popularity_score}/100
              </dd>
            </div>
            {market.instagram_handle && (
              <div>
                <dt className="text-xs text-muted-foreground font-semibold uppercase">
                  Instagram
                </dt>
                <dd>
                  <a
                    href={`https://instagram.com/${market.instagram_handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    @{market.instagram_handle}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {/* Tags */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {market.category_tags.length > 0 && (
          <div className="bg-card border border-border p-5">
            <h2 className="font-semibold text-foreground mb-3">Categories</h2>
            <div className="flex flex-wrap gap-2">
              {market.category_tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {market.vibe_tags.length > 0 && (
          <div className="bg-card border border-border p-5">
            <h2 className="font-semibold text-foreground mb-3">Vibes</h2>
            <div className="flex flex-wrap gap-2">
              {market.vibe_tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Typical items */}
      {market.typical_items.length > 0 && (
        <div className="bg-card border border-border p-5">
          <h2 className="font-semibold text-foreground mb-3">
            What You&apos;ll Find
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {market.typical_items.map((item) => (
              <div
                key={item}
                className="text-sm text-foreground capitalize border border-border p-2 text-center"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live feed: Instagram */}
      {market.instagram_handle && (
        <MarketGallery
          marketHandle={market.instagram_handle}
          marketId={market.id}
        />
      )}

      {/* Live feed: Reddit */}
      <MarketRedditFeed
        marketName={market.name}
        posts={redditPosts}
        loading={redditLoading}
      />

      {/* Sources & provenance */}
      <MarketProvenance
        market={market}
        fetchedAt={fetchedAt}
        redditMentions={redditPosts.length}
      />

      {/* Back button */}
      <Button variant="outline" className="w-full" asChild>
        <Link href="/">← Back to Markets</Link>
      </Button>
    </div>
  );
}
