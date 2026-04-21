import { Market } from '@/lib/types';

/**
 * “New in Town” = newest to the Floh Flow almanack index (not “new to Berlin”).
 *
 * When you add a venue, set `almanack_listed_at` to an ISO date. Whoever has the
 * latest date (ties allowed) gets the ribbon — older listings roll off automatically
 * when something newer is added.
 */
export function getNewInTownIds(markets: Market[]): Set<string> {
  const dated = markets.filter((m) => m.almanack_listed_at);
  if (dated.length === 0) return new Set();

  let maxMs = 0;
  for (const m of dated) {
    const t = new Date(m.almanack_listed_at!).getTime();
    if (t > maxMs) maxMs = t;
  }

  return new Set(
    dated
      .filter((m) => new Date(m.almanack_listed_at!).getTime() === maxMs)
      .map((m) => m.id)
  );
}
