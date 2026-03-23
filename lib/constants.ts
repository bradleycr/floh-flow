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
    google_place_id: 'ChIJFa6HBLdOqEcRs6qj_sXWyBk',
    price_level: '$$',
    popularity_score: 95,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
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
    category_tags: ['vintage', 'designer', 'local', 'sustainable'],
    vibe_tags: ['artsy', 'local', 'hipster', 'community'],
    typical_items: ['vintage clothing', 'handmade goods', 'art', 'jewelry'],
    instagram_handle: 'nowkoelln_flowmarkt',
    instagram_hashtag: '#nowkoellnflowmarkt',
    google_place_id: 'ChIJ15TGNNBOqEcRqUQCwrC1k-A',
    price_level: '$$',
    popularity_score: 78,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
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
    price_level: '$',
    popularity_score: 82,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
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
    price_level: '$$$',
    popularity_score: 72,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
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
    price_level: '$',
    popularity_score: 55,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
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
    price_level: '$$',
    popularity_score: 68,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '7',
    name: 'Straße des 17. Juni Market',
    neighborhood: 'Charlottenburg',
    latitude: 52.5173,
    longitude: 13.3348,
    weekly_schedule: {
      Saturday: { open: '08:00', close: '16:00' },
      Sunday: { open: '08:00', close: '16:00' },
    },
    category_tags: ['large', 'mixed', 'casual', 'clothes'],
    vibe_tags: ['large-scale', 'international', 'casual'],
    typical_items: ['clothing', 'shoes', 'accessories', 'household goods'],
    google_place_id: 'ChIJQxYLgFxOqEcRHr-Uz8RNMTA',
    price_level: '$',
    popularity_score: 65,
    last_verified_timestamp: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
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
