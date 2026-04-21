import { BERLIN_MARKETS } from '@/lib/constants';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const market = BERLIN_MARKETS.find((m) => m.id === id);

    if (!market) {
      return Response.json(
        { success: false, error: 'Market not found' },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: market,
    });
  } catch (error) {
    console.error('[floh-flow] Error in GET /api/markets/[id]:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch market' },
      { status: 500 }
    );
  }
}
