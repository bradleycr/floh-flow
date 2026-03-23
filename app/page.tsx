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

  // Initialize markets on client side only
  useEffect(() => {
    setMarkets(BERLIN_MARKETS);
    setFilteredMarkets(BERLIN_MARKETS);
    setIsLoading(false);
  }, []);

  // Load user location on mount
  useEffect(() => {
    const loadLocation = async () => {
      try {
        const location = await getUserLocation();
        setUserLocation(location);
      } catch {
        // Silently handle location errors
      }
    };
    loadLocation();
  }, []);

  // Sort by distance when location is available
  useEffect(() => {
    if (userLocation && markets.length > 0) {
      const sorted = sortMarketsByDistance(markets, userLocation.lat, userLocation.lng);
      setMarkets(sorted);
    }
  }, [userLocation, markets.length]);

  // Apply filters and search
  useEffect(() => {
    if (markets.length === 0) return;
    
    let filtered = [...markets];

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.vibe_tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
          m.neighborhood.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply smart layer filters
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

    // Sort: open now first, then by popularity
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
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">Loading markets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Hero section */}
        <div className="mb-8">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-5xl font-bold text-foreground">{openMarkets.length}</span>
            <span className="text-lg text-muted-foreground">markets open now</span>
          </div>
          <p className="text-sm text-muted-foreground">
            {closedMarkets.length} closed · {filteredMarkets.length} total in Berlin
          </p>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="search"
            placeholder="Search markets, neighborhoods, vibes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-input border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors"
          />
        </div>

        {/* Filters */}
        <FilterTags activeFilters={activeFilters} onFilterChange={setActiveFilters} />

        {/* Open Markets Section */}
        {openMarkets.length > 0 && (
          <section className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <h2 className="text-sm font-medium text-foreground uppercase tracking-wide">
                Open Now
              </h2>
            </div>
            <div className="space-y-3">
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

        {/* Empty state for open */}
        {openMarkets.length === 0 && !isLoading && (
          <section className="mt-8">
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <p className="text-foreground font-medium mb-2">No markets open right now</p>
              <p className="text-sm text-muted-foreground">
                Check back later or browse closed markets below
              </p>
            </div>
          </section>
        )}

        {/* Closed Markets Section */}
        {closedMarkets.length > 0 && (
          <section className="mt-12">
            <button
              onClick={() => setShowClosed(!showClosed)}
              className="flex items-center gap-2 mb-4 group"
            >
              <div className="w-2 h-2 rounded-full bg-muted-foreground/50" />
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide group-hover:text-foreground transition-colors">
                Closed ({closedMarkets.length})
              </h2>
              <svg 
                className={`w-4 h-4 text-muted-foreground transition-transform ${showClosed ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {showClosed && (
              <div className="space-y-2">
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
          <section className="mt-8">
            <div className="text-center py-12">
              <p className="text-muted-foreground">No markets match your search.</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveFilters([]); }}
                className="text-accent text-sm mt-2 hover:underline"
              >
                Clear filters
              </button>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-16 pb-8 text-center">
          <p className="text-xs text-muted-foreground">
            Data from community check-ins · Last updated live
          </p>
        </footer>
      </main>
    </div>
  );
}
