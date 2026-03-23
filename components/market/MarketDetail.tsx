'use client';

import { Market } from '@/lib/types';
import { isMarketOpenNow, getNextOperatingDay, formatMarketHours } from '@/lib/helpers/market-status';
import { Button } from '@/components/ui/button';
import { STATUS_COLORS } from '@/lib/constants';
import MarketGallery from './MarketGallery';
import Link from 'next/link';

interface MarketDetailProps {
  market: Market;
  onCheckIn?: () => void;
}

export default function MarketDetail({ market, onCheckIn }: MarketDetailProps) {
  const { isOpen, statusLabel, confidence } = isMarketOpenNow(market);
  const nextDay = getNextOperatingDay(market);
  const statusColor = STATUS_COLORS[statusLabel];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{market.neighborhood}</p>
            <h1 className="text-3xl font-bold text-foreground mb-2">{market.name}</h1>
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: statusColor }}
              />
              <span className="text-lg font-semibold" style={{ color: statusColor }}>
                {statusLabel.replace('_', ' ')}
              </span>
              <span className="text-sm text-muted-foreground capitalize">({confidence} confidence)</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            {onCheckIn && (
              <Button onClick={onCheckIn} className="h-10">
                Check In
              </Button>
            )}
            <Button
              variant="outline"
              asChild
              className="h-10"
            >
              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent(market.name + ' Berlin')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Maps
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Map Embed */}
      <div className="w-full h-96 rounded-lg border border-border overflow-hidden bg-card">
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2428.5!2d${market.longitude}!3d${market.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2z${market.latitude},${market.longitude}!5e0!3m2!1sen!2sde!4v123456`}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Operating Hours */}
        <div className="bg-card border border-border rounded-lg p-5">
          <h2 className="font-semibold text-foreground mb-3">Operating Hours</h2>
          <pre className="text-sm text-muted-foreground font-mono whitespace-pre-wrap break-words">
            {formatMarketHours(market)}
          </pre>

          {!isOpen && nextDay && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground font-semibold uppercase mb-1">Next Opening</p>
              <p className="text-sm text-foreground">
                {nextDay.day}: {nextDay.hours}
              </p>
            </div>
          )}
        </div>

        {/* Market Info */}
        <div className="bg-card border border-border rounded-lg p-5">
          <h2 className="font-semibold text-foreground mb-3">About This Market</h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground font-semibold uppercase">Price Level</dt>
              <dd className="text-foreground">{market.price_level}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground font-semibold uppercase">Popularity</dt>
              <dd className="text-foreground">{market.popularity_score}/100</dd>
            </div>
            {market.instagram_handle && (
              <div>
                <dt className="text-xs text-muted-foreground font-semibold uppercase">Instagram</dt>
                <dd>
                  <a
                    href={`https://instagram.com/${market.instagram_handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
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
        {/* Category Tags */}
        {market.category_tags.length > 0 && (
          <div className="bg-card border border-border rounded-lg p-5">
            <h2 className="font-semibold text-foreground mb-3">Categories</h2>
            <div className="flex flex-wrap gap-2">
              {market.category_tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Vibe Tags */}
        {market.vibe_tags.length > 0 && (
          <div className="bg-card border border-border rounded-lg p-5">
            <h2 className="font-semibold text-foreground mb-3">Vibes</h2>
            <div className="flex flex-wrap gap-2">
              {market.vibe_tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-medium capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Typical Items */}
      {market.typical_items.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-5">
          <h2 className="font-semibold text-foreground mb-3">What You'll Find</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {market.typical_items.map((item) => (
              <div
                key={item}
                className="text-sm text-foreground capitalize border border-border rounded p-2 text-center"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Instagram Gallery */}
      {market.instagram_handle && (
        <MarketGallery marketHandle={market.instagram_handle} marketId={market.id} />
      )}

      {/* Back Button */}
      <Button variant="outline" className="w-full" asChild>
        <Link href="/">
          ← Back to Markets
        </Link>
      </Button>
    </div>
  );
}
