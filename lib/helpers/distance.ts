import { Market } from '@/lib/types';

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Sort markets by distance from user location
 */
export function sortMarketsByDistance(
  markets: Market[],
  userLat: number,
  userLon: number
): (Market & { distance: number })[] {
  return markets
    .map((market) => ({
      ...market,
      distance: calculateDistance(userLat, userLon, market.latitude, market.longitude),
    }))
    .sort((a, b) => a.distance - b.distance);
}

/**
 * Get Berlin center coordinates (for default center)
 */
export const BERLIN_CENTER = {
  lat: 52.52,
  lng: 13.405,
};

/**
 * Berlin bounding box for map
 */
export const BERLIN_BOUNDS = {
  north: 52.675,
  south: 52.338,
  east: 13.761,
  west: 13.089,
};

/**
 * Format distance for display
 */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)}m`;
  }
  return `${distanceKm.toFixed(1)}km`;
}

/**
 * Request user's geolocation
 */
export async function getUserLocation(): Promise<{ lat: number; lng: number } | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      console.error('[floh-flow] Geolocation not supported');
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.error('[floh-flow] Geolocation error:', error);
        resolve(null);
      }
    );
  });
}
