# Floh Flow Berlin - Real-Time Flea Market Discovery

A modern web app for discovering and exploring all open flea markets in Berlin in real-time. Find vintage treasures, curated designs, and neighborhood gems nearby.

## Features

### Core Features
- **Real-Time Market Status**: See which markets are open right now with live status indicators
- **Hybrid Map & List View**: Explore markets on an interactive Google Map or browse a sorted list
- **Smart Filtering**: 6 intelligent filter layers to find exactly what you're looking for:
  - Best Deals Right Now - Open markets with low prices
  - Aesthetic & Curated - Beautiful, design-focused markets
  - Tourist Chaos - Popular, crowded, big markets
  - Local Hidden Gems - Undiscovered neighborhood markets
  - Furniture Hunting - Markets specializing in furniture
  - Clothes & Vintage - Fashion and vintage clothing focus
- **Search**: Search by market name, vibe, or item category
- **Market Detail Pages**: Full information including hours, pricing, vibe tags, typical items, and Instagram feed
- **User Check-Ins**: Share crowd levels, price assessments, and ratings to help the community
- **Instagram Integration**: See recent posts from market accounts
- **Distance Sorting**: Automatically sort markets by distance from your location
- **Mobile-Responsive**: Optimized for all devices

### Markets Included
1. Mauerpark Flohmarkt (Sundays) - Iconic, touristy, popular
2. Nowkoelln Flowmarkt (Sundays) - Local, artsy, community-focused
3. Boxhagener Platz (Sundays) - Alternative, creative, anti-commercial
4. Arkonaplatz (Sundays) - Sophisticated, curated, fashion-forward
5. Marheinekeplatz (Thu/Sun) - Neighborhood, casual, chill
6. RAW Gelände (Sat/Sun) - Industrial-chic, cultural events
7. Straße des 17. Juni (Sat/Sun) - Large-scale, international, casual

## Tech Stack

- **Frontend**: Next.js 16 + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Components**: shadcn/ui
- **Database**: Supabase (PostgreSQL) - ready for production data
- **Maps**: Google Maps Embed API
- **API**: Node.js Route Handlers + REST API
- **Design**: Berlin-inspired minimal aesthetic (soft neutrals + bold black + purple accent)

## Project Structure

```
app/
├── layout.tsx                    # Root layout with metadata
├── page.tsx                      # Homepage (map + list + filters)
├── markets/
│   └── [id]/
│       └── page.tsx              # Market detail page
└── api/
    ├── markets/                  # Markets endpoints
    ├── check-in/                 # Check-in creation
    ├── google-places/            # Places API proxy
    └── instagram/                # Instagram posts fetching

components/
├── layout/Header.tsx             # App header
├── market/
│   ├── MarketCard.tsx            # Market card component
│   ├── MarketDetail.tsx          # Detailed market view
│   ├── MarketGallery.tsx         # Instagram posts gallery
│   └── CheckInModal.tsx          # Check-in form modal
└── filters/FilterTags.tsx        # Smart filter buttons

lib/
├── types.ts                      # TypeScript types
├── constants.ts                  # Markets seed data + configs
├── supabase.ts                   # Supabase client
├── helpers/
│   ├── market-status.ts          # Open/closed logic
│   └── distance.ts               # Geolocation & distance calc
```

## Getting Started

### Installation

1. Clone or download this project
2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (.env.local):
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
GOOGLE_PLACES_API_KEY=your_google_places_key (optional)
INSTAGRAM_ACCESS_TOKEN=your_instagram_token (optional)
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Database Setup (Supabase)

If you want to persist data beyond the in-memory mock:

1. Connect Supabase integration in the project settings
2. Run the migration script in `/scripts/setup-db.sql`
3. Update `lib/supabase.ts` to use real database queries

The schema includes:
- **markets** - Market information and metadata
- **market_check_ins** - User check-in data for crowd signals
- **market_instagram_posts** - Cached Instagram posts
- **market_live_status** - Computed live status for performance

## API Integration Roadmap

### Implemented
- ✅ Local market data (seed data)
- ✅ Check-in API (in-memory)
- ✅ Mock Instagram posts
- ✅ Distance calculation
- ✅ Market status logic

### Ready to Implement
- 📋 Google Places API integration (for real open/close status)
- 📋 Instagram API (official Graph API for real posts)
- 📋 Weather API (for market-going decisions)
- 📋 Supabase persistence (instead of in-memory)
- 📋 Reddit scraping (for market mentions)
- 📋 Real-time crowd estimation from check-ins

## Design System

**Color Palette** (Berlin-inspired):
- Background: Soft off-white (#f8f6f3)
- Foreground: Bold black (#1a1a1a)
- Primary: Deep charcoal (#2a2a2a)
- Accent: Purple (#6b5b95)
- Neutrals: Grays for depth

**Typography**:
- Font: Geist (system font)
- Headings: Bold weights
- Body: Regular/Medium weights
- Monospace: Geist Mono

**Layout**:
- Mobile-first responsive design
- Flexbox-based layouts
- Consistent 4px spacing scale

## Future Enhancements

- Real-time crowdsourcing with live check-in heatmaps
- User accounts and favorites
- Push notifications for new markets
- Advanced crowd prediction graphs
- Market recommendations based on user preferences
- Integration with transportation APIs (Berlin public transit)
- Community reviews and ratings
- Seasonal market calendar
- AR (Augmented Reality) for location finding

## Troubleshooting

### Map not showing
- Ensure NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is set
- Check browser console for API key errors
- Verify API is enabled in Google Cloud Console

### Check-ins not persisting
- Currently using in-memory storage
- To persist: Set up Supabase and use `lib/supabase.ts` client

### Instagram posts not loading
- Mock data is being used - requires INSTAGRAM_ACCESS_TOKEN setup
- See `/app/api/instagram/[handle]/route.ts` for implementation

## Contributing

This is a prototype/demo app. Feel free to fork, modify, and deploy!

## License

MIT — see [LICENSE](LICENSE).
