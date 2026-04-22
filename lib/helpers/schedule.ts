import { Market } from '@/lib/types';
import {
  berlinCalendarKey,
  getBerlinMonth,
  berlinWeekdayIndexFromYmd,
} from '@/lib/helpers/berlin-time';

function isMonthInSeason(month: number, range: { start: number; end: number }): boolean {
  if (range.start <= range.end) return month >= range.start && month <= range.end;
  return month >= range.start || month <= range.end;
}

/**
 * True when `ymd` is a Sunday on the biweekly cadence from anchor (inclusive): +0, +14, +28… days.
 * Anchor must be a Sunday in Berlin calendar terms.
 */
export function isBiweeklySundayMatch(ymd: string, anchorYmd: string): boolean {
  if (berlinWeekdayIndexFromYmd(ymd) !== 0) return false;
  const [y, mo, d] = ymd.split('-').map(Number);
  const [ya, ma, da] = anchorYmd.split('-').map(Number);
  const t = Date.UTC(y, mo - 1, d, 12, 0, 0);
  const ta = Date.UTC(ya, ma - 1, da, 12, 0, 0);
  const diffDays = Math.round((t - ta) / 86400000);
  if (diffDays < 0) return false;
  return diffDays % 14 === 0;
}

/**
 * Whether this venue runs on this Berlin calendar day (weekday + seasonal + closures + schedule mode).
 */
export function isMarketOpenOnCalendarDay(
  market: Market,
  dayName: string,
  calendarDate: Date
): boolean {
  const key = berlinCalendarKey(calendarDate);
  const mode = market.schedule_mode ?? 'weekly';

  if (mode === 'explicit_dates') {
    if (!market.operating_dates?.includes(key)) return false;
    if (!market.weekly_schedule[dayName]) return false;
  } else if (mode === 'biweekly_sunday') {
    if (dayName !== 'Sunday' || !market.weekly_schedule.Sunday) return false;
    if (!market.biweekly_anchor_date) return false;
    if (!isBiweeklySundayMatch(key, market.biweekly_anchor_date)) return false;
  } else {
    if (!market.weekly_schedule[dayName]) return false;
  }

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
