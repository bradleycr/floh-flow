import { BERLIN_MARKETS } from '@/lib/constants';
import { isMarketOpenNow } from '@/lib/helpers/market-status';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const filter = searchParams.get('filter');
    const search = searchParams.get('search')?.toLowerCase();

    let markets = [...BERLIN_MARKETS];

    // Filter by search
    if (search) {
      markets = markets.filter(
        (m) =>
          m.name.toLowerCase().includes(search) ||
          m.vibe_tags.some((tag) => tag.toLowerCase().includes(search)) ||
          m.category_tags.some((tag) => tag.toLowerCase().includes(search))
      );
    }

    // Filter by status
    if (filter === 'open') {
      markets = markets.filter((m) => isMarketOpenNow(m).isOpen);
    } else if (filter === 'closed') {
      markets = markets.filter((m) => !isMarketOpenNow(m).isOpen);
    }

    // Sort by popularity
    markets.sort((a, b) => b.popularity_score - a.popularity_score);

    return Response.json({
      success: true,
      data: markets,
      count: markets.length,
    });
  } catch (error) {
    console.error('[floh-flow] Error in GET /api/markets:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch markets' },
      { status: 500 }
    );
  }
}
