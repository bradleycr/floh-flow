/**
 * /api/instagram/[handle]
 *
 * Truth over decoration:
 * - If we have no real Instagram API access, we return "unavailable".
 * - We do not generate fake posts or placeholder images.
 *
 * Proper Instagram integrations need server-side credentials and, for
 * arbitrary public account discovery, additional Meta approval. Until that
 * is configured, the UI should simply hide the gallery.
 */

export async function GET(
  _request: Request,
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

    return Response.json({
      success: false,
      unavailable: true,
      data: [],
      handle,
      source: `https://instagram.com/${encodeURIComponent(handle)}`,
      error:
        'Instagram feed unavailable until a real Graph API integration is configured.',
    });
  } catch (error) {
    console.error('[instagram] failed:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch Instagram posts' },
      { status: 500 }
    );
  }
}
