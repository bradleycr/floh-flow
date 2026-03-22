'use client';

import Link from 'next/link';
import { Market } from '@/lib/types';
import { isMarketOpenNow, getTodayHours } from '@/lib/helpers/market-status';
import { formatDistance } from '@/lib/helpers/distance';
import { STATUS_COLORS, CROWD_COLORS } from '@/lib/constants';
import { Button } from '@/components/ui/button';

interface MarketCardProps {
  market: Market;
  distance?: number;
  crowd?: 'low' | 'medium' | 'high';
  onCheckIn?: (marketId: string) => void;
}

export default function MarketCard({
  market,
  distance,
  crowd = 'medium',
  onCheckIn,
}: MarketCardProps) {
  const { isOpen, statusLabel } = isMarketOpenNow(market);
  const todayHours = getTodayHours(market);
  const statusColor = STATUS_COLORS[statusLabel];
  const crowdColor = CROWD_COLORS[crowd];

  return (
    <Link href={`/markets/${market.id}`}>
      <div className="bg-card rounded-lg border border-border p-4 hover:border-primary transition-colors cursor-pointer group">
        {/* Header with status */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors">
              {market.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: statusColor }}
                title={statusLabel}
              />
              <span className="text-xs text-muted-foreground font-medium">
                {statusLabel.replace('_', ' ')}
              </span>
            </div>
          </div>

          {/* Distance badge */}
          {distance !== undefined && (
            <div className="text-xs font-semibold text-muted-foreground whitespace-nowrap">
              {formatDistance(distance)}
            </div>
          )}
        </div>

        {/* Hours */}
        {todayHours && (
          <p className="text-xs text-muted-foreground mb-3">
            {todayHours}
          </p>
        )}

        {/* Vibe tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {market.vibe_tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs font-medium"
            >
              {tag}
            </span>
          ))}
          {market.vibe_tags.length > 2 && (
            <span className="px-2 py-1 text-xs text-muted-foreground">
              +{market.vibe_tags.length - 2}
            </span>
          )}
        </div>

        {/* Crowd & Actions */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: crowdColor }}
              title={`Crowd: ${crowd}`}
            />
            <span className="text-xs text-muted-foreground capitalize">{crowd}</span>
          </div>

          <div className="flex gap-2">
            {onCheckIn && (
              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.preventDefault();
                  onCheckIn(market.id);
                }}
                className="text-xs h-8"
              >
                Check In
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              asChild
              className="text-xs h-8"
            >
              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent(market.name + ' Berlin')}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                Go
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
