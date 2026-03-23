'use client';

import Link from 'next/link';
import { Market } from '@/lib/types';
import { isMarketOpenNow, getTodayHours } from '@/lib/helpers/market-status';
import { formatDistance } from '@/lib/helpers/distance';

interface MarketCardProps {
  market: Market;
  distance?: number;
  variant?: 'open' | 'closed';
}

export default function MarketCard({
  market,
  distance,
  variant = 'open',
}: MarketCardProps) {
  const { isOpen, statusLabel } = isMarketOpenNow(market);
  const todayHours = getTodayHours(market);
  
  const isOpenNow = variant === 'open' || isOpen;

  return (
    <Link href={`/markets/${market.id}`}>
      <div 
        className={`
          group relative rounded-lg p-4 transition-all duration-200 cursor-pointer
          ${isOpenNow 
            ? 'bg-card border border-accent/30 hover:border-accent hover:bg-accent/5' 
            : 'bg-card/50 border border-border/50 hover:border-border opacity-60 hover:opacity-80'
          }
        `}
      >
        {/* Status indicator line */}
        <div 
          className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-lg transition-colors ${
            isOpenNow ? 'bg-accent' : 'bg-muted-foreground/30'
          }`}
        />
        
        {/* Content */}
        <div className="pl-3">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex-1 min-w-0">
              <h3 className={`font-semibold text-base truncate transition-colors ${
                isOpenNow ? 'text-foreground group-hover:text-accent' : 'text-muted-foreground'
              }`}>
                {market.name}
              </h3>
              
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs font-medium uppercase tracking-wide ${
                  isOpenNow ? 'text-accent' : 'text-muted-foreground'
                }`}>
                  {statusLabel.replace('_', ' ')}
                </span>
                {todayHours && (
                  <>
                    <span className="text-muted-foreground/50">·</span>
                    <span className="text-xs text-muted-foreground">{todayHours}</span>
                  </>
                )}
              </div>
            </div>

            {/* Distance */}
            {distance !== undefined && (
              <span className={`text-xs font-mono whitespace-nowrap ${
                isOpenNow ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {formatDistance(distance)}
              </span>
            )}
          </div>

          {/* Vibe tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {market.vibe_tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className={`px-2 py-0.5 rounded text-xs transition-colors ${
                  isOpenNow 
                    ? 'bg-secondary text-secondary-foreground' 
                    : 'bg-muted/50 text-muted-foreground'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Price level and neighborhood */}
          <div className="flex items-center gap-1 mt-3">
            {['$', '$$', '$$$'].map((level, i) => (
              <span
                key={level}
                className={`text-xs ${
                  i < (market.price_level === '$' ? 1 : market.price_level === '$$' ? 2 : 3)
                    ? isOpenNow ? 'text-accent' : 'text-muted-foreground'
                    : 'text-muted-foreground/30'
                }`}
              >
                $
              </span>
            ))}
            <span className="text-xs text-muted-foreground/50 ml-2">{market.neighborhood}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
