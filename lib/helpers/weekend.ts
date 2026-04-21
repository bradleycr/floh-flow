import { Market } from '@/lib/types';

export type WeekendDay = {
  name: string;
  dateLabel: string;
  date: Date;
  isToday: boolean;
};

/**
 * Return the upcoming weekend days (Fri/Sat/Sun).
 * If today is already inside the weekend, we still include Sat+Sun (and Fri if ahead).
 */
export function getUpcomingWeekend(): WeekendDay[] {
  const now = new Date();
  const todayIdx = now.getDay(); // 0 = Sun, 5 = Fri, 6 = Sat
  const days: WeekendDay[] = [];

  // Include Thursday too if it's today (some markets operate Thu)
  const targetDays: { name: string; jsDay: number }[] = [
    { name: 'Thursday', jsDay: 4 },
    { name: 'Friday', jsDay: 5 },
    { name: 'Saturday', jsDay: 6 },
    { name: 'Sunday', jsDay: 0 },
  ];

  for (const { name, jsDay } of targetDays) {
    let diff = jsDay - todayIdx;
    if (diff < 0) diff += 7;
    // If it's Monday-Wednesday, skip Thursday (show upcoming weekend only)
    if (name === 'Thursday' && todayIdx !== 4) continue;

    const date = new Date(now);
    date.setDate(now.getDate() + diff);

    days.push({
      name,
      date,
      isToday: diff === 0,
      dateLabel: date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
      }),
    });
  }

  return days;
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
