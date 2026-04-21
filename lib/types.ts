export type Market = {
  id: string;
  name: string;
  neighborhood: string;
  latitude: number;
  longitude: number;
  weekly_schedule: WeeklySchedule;
  category_tags: string[];
  vibe_tags: string[];
  typical_items: string[];
  instagram_handle?: string;
  instagram_hashtag?: string;
  /** Verified organiser-owned site (never invented). */
  official_website_url?: string;
  /** Authoritative third-party listing (e.g. Berlin.de) when there is no standalone organiser URL. */
  info_page_url?: string;
  google_place_id?: string;
  price_level: PriceLevel;
  popularity_score: number;
  last_verified_timestamp: string;
  created_at: string;
  updated_at: string;
};

export type WeeklySchedule = {
  [day: string]: {
    open: string; // HH:MM format
    close: string;
  };
};

export type PriceLevel = '$' | '$$' | '$$$';

export type CheckIn = {
  id: string;
  market_id: string;
  user_id?: string;
  crowd_level: CrowdLevel;
  price_level: PriceLevel;
  hidden_gem_rating: number; // 1-5
  timestamp: string;
  created_at: string;
};

export type CrowdLevel = 'low' | 'medium' | 'high';

export type InstagramPost = {
  id: string;
  market_id: string;
  instagram_post_id: string;
  image_url: string;
  caption: string;
  posted_at: string;
  fetched_at: string;
  likes: number;
};

export type LiveStatus = {
  market_id: string;
  is_open_now: boolean;
  confidence_level: ConfidenceLevel;
  status_label: StatusLabel;
  crowd_estimate: CrowdLevel;
  last_updated: string;
};

export type ConfidenceLevel = 'high' | 'medium' | 'low';
export type StatusLabel = 'OPEN' | 'CLOSED' | 'LIKELY_OPEN';

export type FilterLayer = 
  | 'best-deals'
  | 'aesthetic'
  | 'tourist-chaos'
  | 'hidden-gems'
  | 'furniture'
  | 'clothes-vintage';
