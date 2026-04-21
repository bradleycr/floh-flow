import { Market } from '@/lib/types';
import {
  berlinTodayKey,
  berlinWeekdayIndexFromYmd,
  addBerlinYmdDays,
  berlinYmdToDate,
} from '@/lib/helpers/berlin-time';

export type WeekendDay = {
  name: string;
  /** Berlin calendar label, e.g. 25 Apr */
  dateLabel: string;
  /** Anchor instant for this Berlin calendar day (noon UTC from YMD). */
  date: Date;
  /** YYYY-MM-DD in Europe/Berlin — used for schedule rules & React keys. */
  dateKey: string;
  isToday: boolean;
};

/**
 * Calendar Saturday + Sunday in Berlin for the weekend window.
 *
 * `weekendOffsetWeeks`: 0 = this weekend, 1 = the following weekend (Volume II).
 */
export function getUpcomingWeekend(weekendOffsetWeeks = 0): WeekendDay[] {
  const todayYmd = berlinTodayKey();
  let satYmd = getBerlinSaturdayYmd(todayYmd);

  if (weekendOffsetWeeks > 0) {
    satYmd = addBerlinYmdDays(satYmd, 7 * weekendOffsetWeeks);
  }

  const sunYmd = addBerlinYmdDays(satYmd, 1);
  const todayKey = todayYmd;

  return [
    buildWeekendDay('Saturday', satYmd, todayKey),
    buildWeekendDay('Sunday', sunYmd, todayKey),
  ];
}

function getBerlinSaturdayYmd(todayYmd: string): string {
  const wd = berlinWeekdayIndexFromYmd(todayYmd);
  let diffSat: number;
  if (wd === 0) diffSat = -1;
  else if (wd === 6) diffSat = 0;
  else diffSat = (6 - wd + 7) % 7;

  return addBerlinYmdDays(todayYmd, diffSat);
}

function buildWeekendDay(
  name: 'Saturday' | 'Sunday',
  ymd: string,
  todayKey: string
): WeekendDay {
  const date = berlinYmdToDate(ymd);
  return {
    name,
    date,
    dateKey: ymd,
    isToday: ymd === todayKey,
    dateLabel: new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      day: 'numeric',
      month: 'short',
    }).format(date),
  };
}

export function getMarketsForDay(markets: Market[], dayName: string): Market[] {
  return markets
    .filter((m) => m.weekly_schedule[dayName])
    .sort((a, b) => (b.popularity_score || 0) - (a.popularity_score || 0));
}

export function isMarketOpenOnDay(market: Market, dayName: string): boolean {
  return !!market.weekly_schedule[dayName];
}

export function getMarketDayHours(market: Market, dayName: string): string | null {
  const s = market.weekly_schedule[dayName];
  if (!s) return null;
  return `${s.open}–${s.close}`;
}
