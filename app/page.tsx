'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import MarketCard from '@/components/market/MarketCard';
import FilterTags from '@/components/filters/FilterTags';
import { Market, FilterLayer } from '@/lib/types';
import { BERLIN_MARKETS, FILTER_LAYERS } from '@/lib/constants';
import { isMarketOpenNow } from '@/lib/helpers/market-status';
import { sortMarketsByDistance, getUserLocation } from '@/lib/helpers/distance';

export default function Home() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [filteredMarkets, setFilteredMarkets] = useState<Market[]>([]);
  const [activeFilters, setActiveFilters] = useState<FilterLayer[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showClosed, setShowClosed] = useState(false);

  useEffect(() => {
    setMarkets(BERLIN_MARKETS);
    setFilteredMarkets(BERLIN_MARKETS);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const loadLocation = async () => {
      try {
        const location = await getUserLocation();
        setUserLocation(location);
      } catch {
        // Silent fail
      }
    };
    loadLocation();
  }, []);

  useEffect(() => {
    if (userLocation && markets.length > 0) {
      const sorted = sortMarketsByDistance(markets, userLocation.lat, userLocation.lng);
      setMarkets(sorted);
    }
  }, [userLocation, markets.length]);

  useEffect(() => {
    if (markets.length === 0) return;
    
    let filtered = [...markets];

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.vibe_tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
          m.neighborhood.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (activeFilters.length > 0) {
      filtered = filtered.filter((market) => {
        return activeFilters.some((filter) => {
          const filterConfig = FILTER_LAYERS[filter];
          return filterConfig.tags.some((tag) =>
            [...market.vibe_tags, ...market.category_tags, market.price_level]
              .map((t) => t.toLowerCase())
              .includes(tag.toLowerCase())
          );
        });
      });
    }

    filtered.sort((a, b) => {
      const aOpen = isMarketOpenNow(a).isOpen ? 0 : 1;
      const bOpen = isMarketOpenNow(b).isOpen ? 0 : 1;
      if (aOpen !== bOpen) return aOpen - bOpen;
      return b.popularity_score - a.popularity_score;
    });

    setFilteredMarkets(filtered);
  }, [markets, searchQuery, activeFilters]);

  const openMarkets = filteredMarkets.filter((m) => isMarketOpenNow(m).isOpen);
  const closedMarkets = filteredMarkets.filter((m) => !isMarketOpenNow(m).isOpen);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-3 h-3 bg-accent animate-live mx-auto mb-4" />
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Loading</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Hero */}
        <div className="mb-10">
          <div className="flex items-end gap-4 mb-2">
            <span className="text-6xl font-bold text-foreground leading-none">{openMarkets.length}</span>
            <div className="pb-1">
              <p className="text-sm text-muted-foreground">markets</p>
              <p className="text-lg font-medium text-accent">open now</p>
            </div>
          </div>
          <div className="h-px bg-border mt-4" />
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="search"
            placeholder="Search by name, neighborhood, or vibe..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-b border-border px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="mb-8">
          <FilterTags activeFilters={activeFilters} onFilterChange={setActiveFilters} />
        </div>

        {/* Open Markets */}
        {openMarkets.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 bg-accent animate-live" />
              <h2 className="text-xs font-medium text-accent uppercase tracking-widest">
                Open Right Now
              </h2>
            </div>
            <div className="grid gap-3">
              {openMarkets.map((market) => (
                <MarketCard
                  key={market.id}
                  market={market}
                  variant="open"
                  distance={'distance' in market ? (market as unknown as { distance: number }).distance : undefined}
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {openMarkets.length === 0 && !isLoading && (
          <section className="mb-12">
            <div className="border border-dashed border-border p-12 text-center">
              <p className="text-foreground font-medium mb-1">No markets open</p>
              <p className="text-sm text-muted-foreground">
                Most Berlin flea markets run on weekends
              </p>
            </div>
          </section>
        )}

        {/* Closed Markets */}
        {closedMarkets.length > 0 && (
          <section className="mb-12">
            <button
              onClick={() => setShowClosed(!showClosed)}
              className="flex items-center gap-3 mb-4 w-full text-left group"
            >
              <div className="w-2 h-2 bg-muted-foreground/30" />
              <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-widest group-hover:text-foreground transition-colors">
                Closed ({closedMarkets.length})
              </h2>
              <div className="flex-1 h-px bg-border" />
              <svg 
                className={`w-3 h-3 text-muted-foreground transition-transform ${showClosed ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {showClosed && (
              <div className="grid gap-2 opacity-60">
                {closedMarkets.map((market) => (
                  <MarketCard
                    key={market.id}
                    market={market}
                    variant="closed"
                    distance={'distance' in market ? (market as unknown as { distance: number }).distance : undefined}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* No results */}
        {filteredMarkets.length === 0 && !isLoading && (
          <section className="text-center py-16">
            <p className="text-muted-foreground mb-2">No markets found</p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveFilters([]); }}
              className="text-accent text-sm hover:underline"
            >
              Clear all filters
            </button>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-20 pb-8 border-t border-border pt-6">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest text-center">
            Community-powered data from Berlin
          </p>
        </footer>
      </main>
    </div>
  );
}
