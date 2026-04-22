import { Market, FilterLayer } from './types';

export const BERLIN_MARKETS: Market[] = [
  {
    id: '1',
    name: 'Mauerpark Flohmarkt',
    neighborhood: 'Prenzlauer Berg',
    latitude: 52.5404,
    longitude: 13.4012,
    weekly_schedule: {
      Sunday: { open: '08:00', close: '17:00' },
    },
    category_tags: ['vintage', 'clothing', 'furniture', 'records', 'collectibles'],
    vibe_tags: ['popular', 'live-music', 'beer-garden'],
    typical_items: ['vinyl records', 'clothing', 'furniture', 'memorabilia'],
    instagram_handle: 'mauerparkflohmarkt',
    instagram_hashtag: '#mauerparkflohmarkt',
    official_website_url: 'https://www.mauerpark.info/kultur/flohmarkt/',
    hero_image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Berlin-Mauerpark-Flohmarkt_%282%29.jpg',
      source_url:
        'https://commons.wikimedia.org/wiki/File:Berlin-Mauerpark-Flohmarkt_%282%29.jpg',
      caption: 'Sunday flea market at Mauerpark',
    },
    google_place_id: 'ChIJFa6HBLdOqEcRs6qj_sXWyBk',
    closed_dates: ['2026-12-25', '2026-12-26'],
    price_level: '$$',
    popularity_score: 95,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    almanack_listed_at: '2024-06-01T00:00:00.000Z',
  },
  {
    id: '2',
    name: 'Nowkoelln Flowmarkt',
    neighborhood: 'Neukölln',
    latitude: 52.4876,
    longitude: 13.4262,
    weekly_schedule: {
      Sunday: { open: '10:00', close: '18:00' },
    },
    schedule_mode: 'biweekly_sunday',
    /** Confirmed Sunday run aligned with organiser announcements (nowkoelln.de). */
    biweekly_anchor_date: '2026-03-22',
    schedule_source_note:
      'Fortnightly (every 2nd Sunday). Confirmed dates, themes, and stand booking are only on nowkoelln.de.',
    category_tags: ['vintage', 'designer', 'local', 'sustainable'],
    vibe_tags: ['artsy', 'local', 'hipster', 'community'],
    typical_items: ['vintage clothing', 'handmade goods', 'art', 'jewelry'],
    instagram_handle: 'nowkoelln_flowmarkt',
    instagram_hashtag: '#nowkoellnflowmarkt',
    official_website_url: 'https://nowkoelln.de/',
    hero_image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Neuk%C3%B6lln_Maybachufer_Markt-004.jpg',
      source_url:
        'https://commons.wikimedia.org/wiki/File:Neuk%C3%B6lln_Maybachufer_Markt-004.jpg',
      caption: 'Market stalls along Maybachufer (same strip as the Flowmarkt)',
    },
    google_place_id: 'ChIJ15TGNNBOqEcRqUQCwrC1k-A',
    price_level: '$$',
    popularity_score: 78,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    almanack_listed_at: '2024-06-01T00:00:00.000Z',
  },
  {
    id: '3',
    name: 'Boxhagener Platz Flohmarkt',
    neighborhood: 'Friedrichshain',
    latitude: 52.5143,
    longitude: 13.4548,
    weekly_schedule: {
      Sunday: { open: '10:00', close: '18:00' },
    },
    category_tags: ['vintage', 'alternative', 'art', 'music'],
    vibe_tags: ['alternative', 'creative', 'anti-commercial'],
    typical_items: ['vintage records', 'art pieces', 'clothing', 'curiosities'],
    instagram_hashtag: '#boxhagenflohmarkt',
    info_page_url:
      'https://www.berlin.de/special/shopping/flohmaerkte/1998240-1724959-flohmarkt-am-boxhagener-platz.html',
    hero_image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/BoxhagenerPlatzFleamarket.jpg',
      source_url:
        'https://commons.wikimedia.org/wiki/File:BoxhagenerPlatzFleamarket.jpg',
      caption: 'Sunday flea market on Boxhagener Platz',
    },
    price_level: '$',
    popularity_score: 82,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    almanack_listed_at: '2024-06-01T00:00:00.000Z',
  },
  {
    id: '4',
    name: 'Arkonaplatz Flohmarkt',
    neighborhood: 'Mitte',
    latitude: 52.5516,
    longitude: 13.4069,
    weekly_schedule: {
      Sunday: { open: '10:00', close: '18:00' },
    },
    category_tags: ['vintage', 'designer', 'jewelry', 'furniture'],
    vibe_tags: ['sophisticated', 'curated', 'fashion-forward'],
    typical_items: ['vintage fashion', 'designer pieces', 'jewelry', 'accessories'],
    instagram_hashtag: '#arkonaplatzflohmarkt',
    official_website_url: 'https://www.flohmarkt-arkonaplatz.de/',
    hero_image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Berlin_Arkonaplatz_Flohmarkt.jpg',
      source_url:
        'https://commons.wikimedia.org/wiki/File:Berlin_Arkonaplatz_Flohmarkt.jpg',
      caption: 'Flohmarkt am Arkonaplatz',
    },
    price_level: '$$$',
    popularity_score: 72,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    almanack_listed_at: '2024-06-01T00:00:00.000Z',
  },
  {
    id: '5',
    name: 'Marheinekeplatz Flohmarkt',
    neighborhood: 'Kreuzberg',
    latitude: 52.4987,
    longitude: 13.4213,
    weekly_schedule: {
      Thursday: { open: '12:00', close: '18:00' },
      Sunday: { open: '10:00', close: '18:00' },
    },
    category_tags: ['local', 'neighborhood', 'casual', 'mixed'],
    vibe_tags: ['neighborhood', 'casual', 'community', 'chill'],
    typical_items: ['furniture', 'books', 'household goods', 'vintage'],
    info_page_url:
      'https://www.berlin.de/special/shopping/flohmaerkte/2222392-1724959-flohmarkt-am-marheinekeplatz-in-der-berg.html',
    hero_image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Berlin-Kreuzberg_Marheinekeplatz.jpg',
      source_url:
        'https://commons.wikimedia.org/wiki/File:Berlin-Kreuzberg_Marheinekeplatz.jpg',
      caption: 'Marheinekeplatz — the flea market sets up on this square',
    },
    price_level: '$',
    popularity_score: 55,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    almanack_listed_at: '2024-06-01T00:00:00.000Z',
  },
  {
    id: '6',
    name: 'RAW Gelände Flohmarkt',
    neighborhood: 'Friedrichshain',
    latitude: 52.5351,
    longitude: 13.4541,
    weekly_schedule: {
      Saturday: { open: '10:00', close: '18:00' },
      Sunday: { open: '10:00', close: '18:00' },
    },
    category_tags: ['industrial', 'art', 'music', 'culture'],
    vibe_tags: ['industrial-chic', 'creative', 'events', 'cultural'],
    typical_items: ['art', 'vintage', 'music equipment', 'collectibles'],
    instagram_hashtag: '#rawgelandeflohmarkt',
    official_website_url: 'https://www.rawflohmarkt.de/',
    hero_image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/%2820240421%29_RAW-Flohmarkt_01.jpg',
      source_url:
        'https://commons.wikimedia.org/wiki/File:%2820240421%29_RAW-Flohmarkt_01.jpg',
      caption: 'RAW-Gelände flea market, Friedrichshain',
    },
    price_level: '$$',
    popularity_score: 68,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    almanack_listed_at: '2024-06-01T00:00:00.000Z',
  },
  {
    id: '7',
    name: 'Berliner Trödelmarkt (Straße des 17. Juni)',
    neighborhood: 'Charlottenburg–Tiergarten',
    latitude: 52.5173,
    longitude: 13.3348,
    weekly_schedule: {
      Saturday: { open: '08:00', close: '16:00' },
      Sunday: { open: '08:00', close: '16:00' },
    },
    category_tags: ['large', 'mixed', 'casual', 'clothes'],
    vibe_tags: ['large-scale', 'international', 'casual'],
    typical_items: ['clothing', 'shoes', 'accessories', 'household goods'],
    official_website_url: 'https://berlinertroedelmarkt.com/',
    hero_image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Flohmarkt_Tiergarten_-_panoramio.jpg',
      source_url:
        'https://commons.wikimedia.org/wiki/File:Flohmarkt_Tiergarten_-_panoramio.jpg',
      caption:
        'Großer Berliner Trödelmarkt along Straße des 17. Juni (organiser: berlinertroedelmarkt.com)',
    },
    google_place_id: 'ChIJQxYLgFxOqEcRHr-Uz8RNMTA',
    price_level: '$',
    popularity_score: 65,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    almanack_listed_at: '2024-06-01T00:00:00.000Z',
  },
  {
    id: '8',
    name: 'Herrfurthplatz Flohmarkt',
    neighborhood: 'Neukölln',
    latitude: 52.4782,
    longitude: 13.4269,
    weekly_schedule: {
      Saturday: { open: '10:00', close: '16:00' },
    },
    category_tags: ['vintage', 'secondhand', 'local'],
    vibe_tags: ['hip', 'local', 'undiscovered', 'emerging'],
    typical_items: ['vintage clothing', 'records', 'books', 'small furniture'],
    instagram_hashtag: '#herrfurthplatzflohmarkt',
    hero_image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Berlin_-_Genezarethkirche%2C_Herrfurthplatz.jpg',
      source_url:
        'https://commons.wikimedia.org/wiki/File:Berlin_-_Genezarethkirche,_Herrfurthplatz.jpg',
      caption: 'Herrfurthplatz — square where markets are held',
    },
    price_level: '$',
    popularity_score: 62,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    almanack_listed_at: '2026-03-15T00:00:00.000Z',
  },
  {
    id: '9',
    name: 'Flohmarkt Maybachufer',
    neighborhood: 'Neukölln',
    latitude: 52.492,
    longitude: 13.431,
    weekly_schedule: {
      Saturday: { open: '11:00', close: '18:00' },
    },
    category_tags: ['vintage', 'designer', 'crafts'],
    vibe_tags: ['riverside', 'artsy', 'hipster'],
    typical_items: ['vintage', 'art prints', 'ceramics', 'clothing'],
    instagram_hashtag: '#maybachuferflohmarkt',
    official_website_url: 'https://www.maybachufer.de/',
    hero_image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Berlin-Maybachufer-Neuk%C3%B6lln_Flohmarkt.jpg',
      source_url:
        'https://commons.wikimedia.org/wiki/File:Berlin-Maybachufer-Neuk%C3%B6lln_Flohmarkt.jpg',
      caption: 'Flohmarkt scene on the Maybachufer embankment',
    },
    price_level: '$$',
    popularity_score: 70,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    almanack_listed_at: '2024-06-01T00:00:00.000Z',
    months_open: { start: 4, end: 10 },
  },
];

export const FILTER_LAYERS: Record<string, { label: string; description: string; tags: string[] }> = {
  'best-deals': {
    label: 'Best Deals Right Now',
    description: 'Open markets with low prices',
    tags: ['low-price', 'bargains'],
  },
  'aesthetic': {
    label: 'Aesthetic & Curated',
    description: 'Beautiful, design-focused markets',
    tags: ['designer', 'curated', 'sophisticated'],
  },
  'tourist-chaos': {
    label: 'Tourist Chaos',
    description: 'Popular, crowded, big markets',
    tags: ['touristy', 'popular', 'large-scale'],
  },
  'hidden-gems': {
    label: 'Local Hidden Gems',
    description: 'Undiscovered neighborhood markets',
    tags: ['neighborhood', 'local', 'chill'],
  },
  'furniture': {
    label: 'Furniture Hunting',
    description: 'Markets with furniture focus',
    tags: ['furniture', 'industrial-chic'],
  },
  'clothes-vintage': {
    label: 'Clothes & Vintage',
    description: 'Fashion and vintage clothing',
    tags: ['vintage', 'clothing', 'fashion-forward'],
  },
};

// Days of week for scheduling
export const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Crowd level colors for UI
export const CROWD_COLORS = {
  low: '#10b981',
  medium: '#f59e0b',
  high: '#ef4444',
};

// Status label colors
export const STATUS_COLORS = {
  OPEN: '#10b981',
  CLOSED: '#ef4444',
  LIKELY_OPEN: '#f59e0b',
};
