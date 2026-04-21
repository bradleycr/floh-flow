import { Market } from '@/lib/types';

/**
 * Where should someone go to double-check opening hours?
 *
 * Priority:
 *   1. Organiser's own site (when we have verified it exists)
 *   2. Authoritative listing (e.g. Berlin.de) when there is no standalone site
 *   3. Google Maps business page when we have a place id
 *   4. A focused web search as last resort — never invented URLs
 */
export function getHoursVerificationUrl(market: Market): string {
  if (market.official_website_url) {
    return market.official_website_url;
  }
  if (market.info_page_url) {
    return market.info_page_url;
  }
  if (market.google_place_id) {
    return `https://www.google.com/maps/place/?q=place_id:${market.google_place_id}`;
  }
  return `https://www.google.com/search?q=${encodeURIComponent(
    `${market.name} Berlin Öffnungszeiten Flohmarkt`
  )}`;
}

export function getHoursSourceLabel(market: Market): string {
  if (market.official_website_url) return 'Organiser site';
  if (market.info_page_url) return 'City listing';
  if (market.google_place_id) return 'Google Maps';
  return 'Web search';
}
