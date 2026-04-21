import { Market } from '@/lib/types';
import { berlinCalendarKey, getBerlinMonth } from '@/lib/helpers/berlin-time';

function isMonthInSeason(month: number, range: { start: number; end: number }): boolean {
  if (range.start <= range.end) return month >= range.start && month <= range.end;
  return month >= range.start || month <= range.end;
}

/**
 * Typical weekly row in the almanack, plus Berlin-calendar reality:
 * one-off closures, seasonal outdoor months, etc.
 */
export function isMarketOpenOnCalendarDay(
  market: Market,
  dayName: string,
  calendarDate: Date
): boolean {
  if (!market.weekly_schedule[dayName]) return false;

  const key = berlinCalendarKey(calendarDate);
  if (market.closed_dates?.includes(key)) return false;

  if (market.months_open) {
    const m = getBerlinMonth(calendarDate);
    if (!isMonthInSeason(m, market.months_open)) return false;
  }

  return true;
}

export function getMarketsForCalendarDay(
  markets: Market[],
  dayName: string,
  calendarDate: Date
): Market[] {
  return markets
    .filter((m) => isMarketOpenOnCalendarDay(m, dayName, calendarDate))
    .sort((a, b) => (b.popularity_score || 0) - (a.popularity_score || 0));
}
