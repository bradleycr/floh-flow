'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import MarketCard from '@/components/market/MarketCard';
import FilterTags from '@/components/filters/FilterTags';
import { Market, FilterLayer } from '@/lib/types';
import { BERLIN_MARKETS, FILTER_LAYERS } from '@/lib/constants';
import { isMarketOpenNow } from '@/lib/helpers/market-status';
import { sortMarketsByDistance, getUserLocation, BERLIN_CENTER } from '@/lib/helpers/distance';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [markets, setMarkets] = useState<Market[]>(BERLIN_MARKETS);
  const [filteredMarkets, setFilteredMarkets] = useState<Market[]>(BERLIN_MARKETS);
  const [activeFilters, setActiveFilters] = useState<FilterLayer[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Load user location on mount
  useEffect(() => {
    const loadLocation = async () => {
      const location = await getUserLocation();
      setUserLocation(location);
      setIsLoading(false);
    };

    loadLocation();
  }, []);

  // Sort by distance when location is available
  useEffect(() => {
    if (userLocation && markets.length > 0) {
      const sorted = sortMarketsByDistance(
        markets,
        userLocation.lat,
        userLocation.lng
      );
      setMarkets(sorted);
    }
  }, [userLocation]);

  // Apply filters and search
  useEffect(() => {
    let filtered = markets;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.vibe_tags.some((tag) =>
            tag.toLowerCase().includes(searchQuery.toLowerCase())
          )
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

    // Sort: open now first, then by distance, then by popularity
    filtered.sort((a, b) => {
      const aOpen = isMarketOpenNow(a).isOpen ? 0 : 1;
      const bOpen = isMarketOpenNow(b).isOpen ? 0 : 1;

      if (aOpen !== bOpen) return aOpen - bOpen;

      // If distances available, sort by distance
      if ('distance' in a && 'distance' in b) {
        return (a as any).distance - (b as any).distance;
      }

      return b.popularity_score - a.popularity_score;
    });

    setFilteredMarkets(filtered);
  }, [markets, searchQuery, activeFilters]);

  const openMarkets = filteredMarkets.filter((m) => isMarketOpenNow(m).isOpen);
  const closedMarkets = filteredMarkets.filter((m) => !isMarketOpenNow(m).isOpen);

  const googleMapsEmbedUrl = `https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d77636.98322528928!2d13.405!3d52.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!0x47a84e373f35beab:0x42dc8c1095b1d0bb!2m0!3e0&z=12`;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <Input
            type="search"
            placeholder="Search markets, vibes, items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Filter Tags */}
        <FilterTags activeFilters={activeFilters} onFilterChange={setActiveFilters} />

        {/* Map and List Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="w-full h-96 rounded-lg border border-border overflow-hidden bg-card">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                src={googleMapsEmbedUrl}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground font-semibold uppercase">Open Now</p>
              <p className="text-3xl font-bold text-primary">{openMarkets.length}</p>
              <p className="text-xs text-muted-foreground mt-1">out of {filteredMarkets.length}</p>
            </div>

            {userLocation && (
              <div className="bg-card border border-border rounded-lg p-4">
                <p className="text-xs text-muted-foreground font-semibold uppercase">Your Location</p>
                <p className="text-sm text-foreground mt-2">
                  Lat: {userLocation.lat.toFixed(4)}
                  <br />
                  Lng: {userLocation.lng.toFixed(4)}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Markets List */}
        <div className="space-y-6">
          {/* Open Markets */}
          {openMarkets.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-foreground mb-3">
                Open Now ({openMarkets.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {openMarkets.map((market) => (
                  <MarketCard
                    key={market.id}
                    market={market}
                    distance={('distance' in market) ? (market as any).distance : undefined}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Closed Markets */}
          {closedMarkets.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-foreground mb-3">
                Closed ({closedMarkets.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {closedMarkets.map((market) => (
                  <MarketCard
                    key={market.id}
                    market={market}
                    distance={('distance' in market) ? (market as any).distance : undefined}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {filteredMarkets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-base">
                No markets found matching your filters.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
