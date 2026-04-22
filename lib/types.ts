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
  /**
   * Editorial photo from Wikimedia Commons (direct upload URL).
   * Always paired with a file page link so anyone can verify license & photographer.
   */
  hero_image?: MarketHeroImage;
  price_level: PriceLevel;
  popularity_score: number;
  last_verified_timestamp: string;
  created_at: string;
  updated_at: string;
  /**
   * When this venue was first added to the Floh Flow index. Drives “New in Town”
   * — see `getNewInTownIds` (latest date wins; ties share the ribbon).
   */
  almanack_listed_at?: string;
  /**
   * Berlin-calendar YYYY-MM-DD when this venue is skipped (holiday, break week, etc.).
   * Checked against each weekend day we render.
   */
  closed_dates?: string[];
  /**
   * Inclusive month range (1–12) when this outdoor / seasonal market runs.
   * Omit for year-round listings (still subject to `closed_dates`).
   */
  months_open?: { start: number; end: number };
  /**
   * weekly (default) = every week on listed weekdays.
   * biweekly_sunday = only every second Sunday from `biweekly_anchor_date` (Berlin).
   * explicit_dates = only on `operating_dates` (still use weekly_schedule for hours per weekday).
   */
  schedule_mode?: 'weekly' | 'biweekly_sunday' | 'explicit_dates';
  /** Berlin YYYY-MM-DD (a Sunday) when a biweekly run occurs — from organiser calendar. */
  biweekly_anchor_date?: string;
  /** When `schedule_mode` is explicit_dates — Berlin YYYY-MM-DD list of open days. */
  operating_dates?: string[];
  /** One line from / pointing to the organiser (shown next to hours). */
  schedule_source_note?: string;
};

export type MarketHeroImage = {
  url: string;
  /** Commons file page — author, date, and license live here. */
  source_url: string;
  /** Honest one-liner: what the photo actually shows. */
  caption: string;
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
