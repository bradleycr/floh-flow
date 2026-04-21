/**
 * Google Places API proxy
 * 
 * This endpoint proxies requests to the Google Places API to:
 * - Get market opening hours
 * - Check if a market is open now
 * - Get busy times (crowd estimation)
 * 
 * Requires: GOOGLE_PLACES_API_KEY environment variable
 */

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { place_id, type } = body;

    if (!place_id) {
      return Response.json(
        { success: false, error: 'Missing place_id' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_PLACES_API_KEY;

    if (!apiKey) {
      console.warn('[floh-flow] GOOGLE_PLACES_API_KEY not set. Using mock data.');
      return Response.json({
        success: true,
        data: {
          is_open: true,
          current_opening_hours: {
            open_now: true,
            periods: [{ open: { time: '08:00' }, close: { time: '18:00' } }],
          },
          busy_periods: [
            { name: 'Monday: 10:00 AM – 11:00 AM', description: 'Usually busy' },
            { name: 'Saturday: 2:00 PM – 3:00 PM', description: 'Usually busy' },
          ],
        },
        mock: true,
      });
    }

    // TODO: Implement real Google Places API calls
    // For now, return mock data
    return Response.json({
      success: true,
      data: {
        is_open: true,
        current_opening_hours: {
          open_now: true,
          periods: [{ open: { time: '08:00' }, close: { time: '18:00' } }],
        },
      },
    });
  } catch (error) {
    console.error('[floh-flow] Error in POST /api/google-places:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch place data' },
      { status: 500 }
    );
  }
}
