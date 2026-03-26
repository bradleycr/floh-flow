'use client';

import { Market } from '@/lib/types';
import { isMarketOpenNow, getTodayHours, getNextOperatingDay } from '@/lib/helpers/market-status';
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
  const { isOpen } = isMarketOpenNow(market);
  const todayHours = getTodayHours(market);
  const nextDay = !isOpen ? getNextOperatingDay(market) : null;
  
  const isOpenNow = variant === 'open' && isOpen;

  return (
    <div 
      className={`
        relative border transition-all duration-150 cursor-pointer
        ${isOpenNow 
          ? 'bg-card border-accent/30 hover:border-accent' 
          : 'bg-card/50 border-border hover:border-muted-foreground/40 opacity-70 hover:opacity-90'
        }
      `}
    >
      <div className="p-4">
        {/* Top row: Status + Name */}
        <div className="flex items-start gap-3 mb-3">
          {/* Status indicator */}
          <div className={`mt-1.5 shrink-0 ${isOpenNow ? 'w-2 h-2 bg-accent animate-live' : 'w-1.5 h-1.5 bg-muted-foreground/30'}`} />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className={`font-medium leading-tight transition-colors ${
                  isOpenNow ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {market.name}
                </h3>
                <p className="text-xs text-muted-foreground/60 mt-0.5">
                  {market.neighborhood}
                </p>
              </div>

              {distance !== undefined && (
                <span className="text-xs text-muted-foreground font-mono tabular-nums shrink-0">
                  {formatDistance(distance)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Middle: Hours info */}
        <div className={`text-xs mb-3 ml-5 ${isOpenNow ? 'text-accent' : 'text-muted-foreground/50'}`}>
          {isOpenNow && todayHours ? (
            <span>Until {todayHours.split('–')[1] || todayHours}</span>
          ) : nextDay ? (
            <span>Opens {nextDay.day} {nextDay.hours.open}</span>
          ) : (
            <span>Check schedule</span>
          )}
        </div>

        {/* Bottom: Vibes + Price */}
        <div className="flex items-center justify-between gap-2 ml-5">
          <div className="flex gap-3">
            {market.vibe_tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-muted-foreground/60 uppercase tracking-wider"
              >
                {tag.replace(/-/g, ' ')}
              </span>
            ))}
          </div>
          
          <span className="text-xs text-muted-foreground/50 font-mono">
            {market.price_level}
          </span>
        </div>
      </div>

      {/* Bottom accent line for open markets */}
      {isOpenNow && (
        <div className="h-px bg-accent" />
      )}
    </div>
  );
}
