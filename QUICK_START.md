# Floh Flow Berlin - Quick Start Guide

## 🚀 Start Developing in 30 Seconds

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Visit [http://localhost:3000](http://localhost:3000)

## ✨ What You'll See

- **Homepage**: Map of Berlin with all flea markets + list view
- **Live Status**: Green (OPEN), Yellow (LIKELY OPEN), Red (CLOSED)
- **7 Pre-Loaded Markets**: Real Berlin flea markets with real coordinates
- **Smart Filters**: 6 intelligent filter layers to find your perfect market
- **Search Bar**: Search by market name, vibe, or items
- **Market Cards**: Click to see detailed info, hours, vibes, items
- **Instagram Feed**: Live Instagram posts from market accounts (mock data)
- **Check-In Modal**: Share crowd/price assessments

## 🎯 Key Features to Try

1. **View Market Details**
   - Click any market card
   - See full hours, categories, vibes, typical items
   - View Instagram feed
   - Submit a check-in

2. **Use Smart Filters**
   - Click "Best Deals Right Now"
   - Watch list update to show low-price markets
   - Combine filters for specific searches

3. **Search Markets**
   - Type "vintage" in search bar
   - Type "designer" to find curated markets
   - Type "furniture" for furniture hunting

4. **Check Distances**
   - Browser will ask for location permission
   - Markets auto-sort by distance from you
   - Distances show on each card

5. **Submit Check-In**
   - Click "Check In" on any market
   - Select crowd level, price, and rating
   - See confirmation message

## 📝 Environment Setup (Optional)

To enable Google Maps, create `.env.local`:

```bash
cp .env.example .env.local
```

Add your API keys:
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

Without this, you'll see an embedded placeholder map.

## 📂 File Structure Highlight

```
app/page.tsx              ← Homepage with map + list
app/markets/[id]/page.tsx ← Market detail page
components/               ← Reusable UI components
lib/                      ← Business logic & helpers
  ├── constants.ts        ← 7 seed markets data
  ├── types.ts            ← TypeScript definitions
  └── helpers/            ← Logic functions
```

## 🔌 API Endpoints (Working)

All endpoints work with mock/seed data:

```
GET  /api/markets              → List all markets
GET  /api/markets/[id]         → Get single market
POST /api/check-in             → Create check-in
GET  /api/check-in             → Get check-ins
```

Test in browser console:
```javascript
fetch('/api/markets').then(r => r.json()).then(console.log)
```

## 🎨 Design Highlights

- **Minimal Berlin Aesthetic**: Soft background, bold black text, purple accents
- **Responsive**: Works great on mobile, tablet, desktop
- **Fast**: No bloat, lightweight components
- **Accessible**: Semantic HTML, ARIA attributes, keyboard navigation

## 🛠️ Common Tasks

### Add a New Market
Edit `lib/constants.ts` → `BERLIN_MARKETS` array

### Change Colors
Edit `app/globals.css` → CSS custom properties section

### Modify Filters
Edit `lib/constants.ts` → `FILTER_LAYERS` object

### Update Market Hours
Edit `lib/constants.ts` → `weekly_schedule` for any market

## 🚀 Deploy to Vercel

1. Push to GitHub (or keep local)
2. Go to [vercel.com](https://vercel.com)
3. Import this project
4. Add environment variables in Settings
5. Deploy

That's it! Your app is live at `yourproject.vercel.app`

## 📚 Learn More

- Read [README.md](./README.md) for full feature list
- Check [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) for technical details
- Explore `/scripts/setup-db.sql` for database schema

## ❓ Troubleshooting

**Map not showing?**
- Map works without API key (embedded iframe)
- It's normal to see placeholder

**Markets not appearing?**
- They're loaded from `lib/constants.ts`
- Check console for errors with `npm run dev`

**Filters not working?**
- Open browser DevTools → Console
- No errors = working correctly
- Try "Best Deals Right Now" filter first

**Geolocation not working?**
- Allow location access when prompted
- Browser must have geolocation permission
- Falls back to Berlin center if denied

## 💡 Next Steps

1. Try different filter combinations
2. Submit a few check-ins
3. Explore the code structure
4. Add your own features!

Enjoy discovering Berlin's flea markets! 🎉
