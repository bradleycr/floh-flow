'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import MarketCard from '@/components/market/MarketCard';
import FilterTags from '@/components/filters/FilterTags';
import BerlinMap from '@/components/map/BerlinMap';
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
  const [showAllMarkets, setShowAllMarkets] = useState(true);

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

  const handleMarketClick = (market: Market) => {
    const element = document.getElementById(`market-${market.id}`);
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-2 h-2 bg-accent animate-live mx-auto mb-4" />
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Loading</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Map Section */}
        <section className="mb-8">
          <BerlinMap markets={filteredMarkets} onMarketClick={handleMarketClick} />
        </section>

        {/* Stats Bar */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent animate-live" />
              <span className="text-sm">
                <span className="text-accent font-medium">{openMarkets.length}</span>
                <span className="text-muted-foreground ml-1">open now</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-muted-foreground/40" />
              <span className="text-sm text-muted-foreground">
                {closedMarkets.length} closed
              </span>
            </div>
          </div>
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
            {filteredMarkets.length} total
          </span>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="search"
            placeholder="Search markets, neighborhoods..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-b border-border px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="mb-8">
          <FilterTags activeFilters={activeFilters} onFilterChange={setActiveFilters} />
        </div>

        {/* Toggle View */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setShowAllMarkets(true)}
            className={`text-xs uppercase tracking-wider pb-1 border-b-2 transition-colors ${
              showAllMarkets 
                ? 'text-foreground border-accent' 
                : 'text-muted-foreground border-transparent hover:text-foreground'
            }`}
          >
            All Markets
          </button>
          <button
            onClick={() => setShowAllMarkets(false)}
            className={`text-xs uppercase tracking-wider pb-1 border-b-2 transition-colors ${
              !showAllMarkets 
                ? 'text-foreground border-accent' 
                : 'text-muted-foreground border-transparent hover:text-foreground'
            }`}
          >
            Open Only
          </button>
        </div>

        {/* Markets List */}
        {showAllMarkets ? (
          <section className="space-y-2">
            {filteredMarkets.map((market) => (
              <div key={market.id} id={`market-${market.id}`}>
                <Link href={`/markets/${market.id}`}>
                  <MarketCard
                    market={market}
                    variant={isMarketOpenNow(market).isOpen ? 'open' : 'closed'}
                    distance={'distance' in market ? (market as unknown as { distance: number }).distance : undefined}
                  />
                </Link>
              </div>
            ))}
          </section>
        ) : (
          <>
            {/* Open Markets */}
            {openMarkets.length > 0 ? (
              <section className="space-y-2">
                {openMarkets.map((market) => (
                  <div key={market.id} id={`market-${market.id}`}>
                    <Link href={`/markets/${market.id}`}>
                      <MarketCard
                        market={market}
                        variant="open"
                        distance={'distance' in market ? (market as unknown as { distance: number }).distance : undefined}
                      />
                    </Link>
                  </div>
                ))}
              </section>
            ) : (
              <section className="border border-dashed border-border p-12 text-center">
                <p className="text-foreground mb-1">No markets open right now</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Most Berlin flea markets run on weekends
                </p>
                <button
                  onClick={() => setShowAllMarkets(true)}
                  className="text-sm text-accent hover:underline"
                >
                  View all markets
                </button>
              </section>
            )}
          </>
        )}

        {/* No results */}
        {filteredMarkets.length === 0 && (
          <section className="text-center py-16 border border-dashed border-border">
            <p className="text-muted-foreground mb-2">No markets match your filters</p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveFilters([]); }}
              className="text-accent text-sm hover:underline"
            >
              Clear all filters
            </button>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-16 pb-8 border-t border-border pt-6">
          <p className="text-[10px] text-muted-foreground/50 uppercase tracking-widest text-center">
            Flohmarkt data from Berlin
          </p>
        </footer>
      </main>
    </div>
  );
}
