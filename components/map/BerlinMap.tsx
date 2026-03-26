'use client';

import { Market } from '@/lib/types';
import { isMarketOpenNow } from '@/lib/helpers/market-status';

interface BerlinMapProps {
  markets: Market[];
  onMarketClick?: (market: Market) => void;
}

export default function BerlinMap({ markets, onMarketClick }: BerlinMapProps) {
  // Berlin bounding box for SVG viewBox
  const minLat = 52.47;
  const maxLat = 52.56;
  const minLng = 13.30;
  const maxLng = 13.48;

  // Convert lat/lng to SVG coordinates
  const toSvgX = (lng: number) => ((lng - minLng) / (maxLng - minLng)) * 100;
  const toSvgY = (lat: number) => 100 - ((lat - minLat) / (maxLat - minLat)) * 100;

  return (
    <div className="relative w-full aspect-[16/10] bg-card border border-border overflow-hidden">
      {/* Background grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      />
      
      {/* River Spree approximation */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          d="M 0 55 Q 20 52, 40 48 T 60 50 T 80 45 T 100 42"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          className="text-muted-foreground/20"
        />
      </svg>

      {/* Market markers */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {markets.map((market) => {
          const { isOpen } = isMarketOpenNow(market);
          const x = toSvgX(market.longitude);
          const y = toSvgY(market.latitude);

          return (
            <g 
              key={market.id} 
              className="cursor-pointer"
              onClick={() => onMarketClick?.(market)}
            >
              {/* Outer ring for open markets */}
              {isOpen && (
                <circle
                  cx={x}
                  cy={y}
                  r="3"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="0.3"
                  className="animate-ping"
                  style={{ animationDuration: '2s' }}
                />
              )}
              
              {/* Main marker */}
              <circle
                cx={x}
                cy={y}
                r={isOpen ? 2 : 1.2}
                fill={isOpen ? 'var(--accent)' : 'var(--muted-foreground)'}
                className={`transition-all hover:scale-150 ${isOpen ? 'opacity-100' : 'opacity-40'}`}
              />
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 flex items-center gap-4 text-[10px] text-muted-foreground uppercase tracking-wider">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-accent" />
          <span>Open</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
          <span>Closed</span>
        </div>
      </div>

      {/* Berlin label */}
      <div className="absolute top-3 left-3">
        <span className="text-[10px] text-muted-foreground/50 uppercase tracking-widest">Berlin</span>
      </div>
    </div>
  );
}
