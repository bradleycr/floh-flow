'use client';

import Link from 'next/link';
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
    <Link href={`/markets/${market.id}`} className="block group">
      <div 
        className={`
          relative border transition-all duration-150
          ${isOpenNow 
            ? 'bg-card border-accent/40 hover:border-accent' 
            : 'bg-card/40 border-border hover:border-border/80'
          }
        `}
      >
        {/* Live indicator for open markets */}
        {isOpenNow && (
          <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
            <div className="absolute top-2 right-[-20px] w-[80px] text-center transform rotate-45 bg-accent text-[9px] font-bold text-accent-foreground uppercase tracking-wider py-0.5">
              Open
            </div>
          </div>
        )}
        
        <div className="p-4">
          {/* Top row: Name + Distance */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex-1 min-w-0">
              <h3 className={`font-semibold text-base leading-tight transition-colors ${
                isOpenNow ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {market.name}
              </h3>
              <p className={`text-xs mt-0.5 ${isOpenNow ? 'text-muted-foreground' : 'text-muted-foreground/60'}`}>
                {market.neighborhood}
              </p>
            </div>

            {distance !== undefined && (
              <span className={`text-xs font-mono tabular-nums ${
                isOpenNow ? 'text-foreground' : 'text-muted-foreground/60'
              }`}>
                {formatDistance(distance)}
              </span>
            )}
          </div>

          {/* Middle: Hours or next opening */}
          <div className={`text-xs mb-3 ${isOpenNow ? 'text-accent' : 'text-muted-foreground/70'}`}>
            {isOpenNow && todayHours ? (
              <span className="font-medium">Until {todayHours.split('–')[1] || todayHours}</span>
            ) : nextDay ? (
              <span>Opens {nextDay.day} {nextDay.hours.open}</span>
            ) : (
              <span>Check schedule</span>
            )}
          </div>

          {/* Bottom: Tags + Price */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1">
              {market.vibe_tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className={`px-1.5 py-0.5 text-[10px] uppercase tracking-wide border ${
                    isOpenNow 
                      ? 'border-border text-foreground/80' 
                      : 'border-border/50 text-muted-foreground/60'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <span className={`text-xs font-mono ${
              isOpenNow ? 'text-foreground' : 'text-muted-foreground/50'
            }`}>
              {market.price_level}
            </span>
          </div>
        </div>

        {/* Bottom accent line for open markets */}
        {isOpenNow && (
          <div className="h-0.5 bg-accent" />
        )}
      </div>
    </Link>
  );
}
