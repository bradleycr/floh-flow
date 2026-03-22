/**
 * Instagram API endpoint
 * 
 * Fetches recent Instagram posts for a market handle/hashtag
 * 
 * Requires: INSTAGRAM_ACCESS_TOKEN environment variable (for official API)
 * Or can use hashtag scraping (unofficial)
 */

export async function GET(
  request: Request,
  { params }: { params: Promise<{ handle: string }> }
) {
  try {
    const { handle } = await params;

    if (!handle) {
      return Response.json(
        { success: false, error: 'Missing handle parameter' },
        { status: 400 }
      );
    }

    // For now, return mock data since Instagram API requires official approval
    // In production, you would:
    // 1. Use Instagram Graph API (requires business account)
    // 2. Or scrape public posts (with proper attribution)
    // 3. Or use a third-party service

    const mockPosts = [
      {
        id: '1',
        instagram_post_id: 'ig-1',
        image_url: 'https://via.placeholder.com/400x400?text=Vintage+Finds',
        caption: 'Amazing finds at the market today! 💚',
        posted_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        likes: 234,
      },
      {
        id: '2',
        instagram_post_id: 'ig-2',
        image_url: 'https://via.placeholder.com/400x400?text=Flea+Market',
        caption: 'Sunday vibes at our favorite spot 🎉',
        posted_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        likes: 567,
      },
      {
        id: '3',
        instagram_post_id: 'ig-3',
        image_url: 'https://via.placeholder.com/400x400?text=Berlin+Market',
        caption: 'Packed today! Come join us 🙌',
        posted_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        likes: 312,
      },
    ];

    console.log(`[v0] Fetching Instagram posts for: ${handle}`);

    return Response.json({
      success: true,
      data: mockPosts,
      handle,
      mock: true,
      message: 'Using mock data. Connect Instagram API for real posts.',
    });
  } catch (error) {
    console.error('[v0] Error in GET /api/instagram/[handle]:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch Instagram posts' },
      { status: 500 }
    );
  }
}
