import { CheckIn } from '@/lib/types';

// Mock storage for check-ins in memory (in production, use Supabase)
const checkIns: CheckIn[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { market_id, crowd_level, price_level, hidden_gem_rating } = body;

    if (!market_id || !crowd_level || !price_level) {
      return Response.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const checkIn: CheckIn = {
      id: crypto.randomUUID(),
      market_id,
      crowd_level,
      price_level,
      hidden_gem_rating,
      timestamp: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };

    checkIns.push(checkIn);

    // TODO: Persist to Supabase
    console.log('[floh-flow] Check-in created:', checkIn);

    return Response.json({
      success: true,
      data: checkIn,
      message: 'Check-in recorded! Thanks for sharing.',
    });
  } catch (error) {
    console.error('[floh-flow] Error in POST /api/check-in:', error);
    return Response.json(
      { success: false, error: 'Failed to create check-in' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const marketId = searchParams.get('market_id');

    let filtered = checkIns;

    if (marketId) {
      filtered = checkIns.filter((c) => c.market_id === marketId);
    }

    return Response.json({
      success: true,
      data: filtered,
      count: filtered.length,
    });
  } catch (error) {
    console.error('[floh-flow] Error in GET /api/check-in:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch check-ins' },
      { status: 500 }
    );
  }
}
