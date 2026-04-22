import { Market, StatusLabel, ConfidenceLevel } from '@/lib/types';
import {
  berlinTimeHHMM,
  berlinWeekdayLong,
  berlinYmdToDate,
  addBerlinYmdDays,
  berlinTodayKey,
  formatBerlinLongDateWithWeekday,
} from '@/lib/helpers/berlin-time';
import { isMarketOpenOnCalendarDay } from '@/lib/helpers/schedule';
import { getHoursVerificationUrl } from '@/lib/helpers/hours-source';

function sourceHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'organiser';
  }
}

/**
 * Open/closed now using Europe/Berlin and full schedule rules (biweekly, explicit dates, etc.).
 */
export function isMarketOpenNow(market: Market): {
  isOpen: boolean;
  statusLabel: StatusLabel;
  confidence: ConfidenceLevel;
} {
  const now = new Date();
  const dayName = berlinWeekdayLong(now);

  if (!isMarketOpenOnCalendarDay(market, dayName, now)) {
    return { isOpen: false, statusLabel: 'CLOSED', confidence: 'high' };
  }

  const schedule = market.weekly_schedule[dayName];
  if (!schedule) {
    return { isOpen: false, statusLabel: 'CLOSED', confidence: 'high' };
  }

  const t = berlinTimeHHMM(now);
  const open = schedule.open;
  const close = schedule.close;
  const isOpen = t >= open && t <= close;

  return {
    isOpen,
    statusLabel: isOpen ? 'OPEN' : 'CLOSED',
    confidence: 'high',
  };
}

export function getTodayHours(market: Market): string | null {
  const now = new Date();
  const dayName = berlinWeekdayLong(now);
  if (!isMarketOpenOnCalendarDay(market, dayName, now)) return null;
  const schedule = market.weekly_schedule[dayName];
  if (!schedule) return null;
  return `${schedule.open} - ${schedule.close}`;
}

export type NextMarketOpening = {
  dayName: string;
  /** Berlin YYYY-MM-DD */
  dateKey: string;
  /** e.g. Sunday, 22 March 2026 */
  dateLabelLong: string;
  hours: string;
  sourceUrl: string;
  sourceHostname: string;
  scheduleNote?: string;
};

/**
 * Next time this market is open (Berlin): today later, or a future calendar day.
 */
export function getNextMarketOpening(market: Market): NextMarketOpening | null {
  const sourceUrl = getHoursVerificationUrl(market);
  const host = sourceHostname(sourceUrl);
  const note = market.schedule_source_note;

  const todayKey = berlinTodayKey();
  const now = new Date();

  for (let i = 0; i < 400; i++) {
    const ymd = addBerlinYmdDays(todayKey, i);
    const d = berlinYmdToDate(ymd);
    const dayName = berlinWeekdayLong(d);

    if (!isMarketOpenOnCalendarDay(market, dayName, d)) continue;

    const schedule = market.weekly_schedule[dayName];
    if (!schedule) continue;

    if (i === 0) {
      const t = berlinTimeHHMM(now);
      if (t < schedule.open) {
        return {
          dayName,
          dateKey: ymd,
          dateLabelLong: formatBerlinLongDateWithWeekday(d),
          hours: `${schedule.open}–${schedule.close}`,
          sourceUrl,
          sourceHostname: host,
          scheduleNote: note,
        };
      }
      if (t >= schedule.open && t <= schedule.close) {
        /** Open right now — “next” means the following market day after today. */
        continue;
      }
      continue;
    }

    return {
      dayName,
      dateKey: ymd,
      dateLabelLong: formatBerlinLongDateWithWeekday(d),
      hours: `${schedule.open}–${schedule.close}`,
      sourceUrl,
      sourceHostname: host,
      scheduleNote: note,
    };
  }

  return null;
}

/** @deprecated Use getNextMarketOpening — kept for any stray imports */
export function getNextOperatingDay(
  market: Market
): { day: string; hours: string } | null {
  const n = getNextMarketOpening(market);
  if (!n) return null;
  return { day: n.dayName, hours: n.hours };
}

export function formatMarketHours(market: Market): string {
  const mode = market.schedule_mode ?? 'weekly';
  const lines: string[] = [];

  if (mode === 'biweekly_sunday' && market.weekly_schedule.Sunday) {
    const s = market.weekly_schedule.Sunday;
    lines.push(
      `Sunday (every 2nd Sunday / fortnightly): ${s.open}–${s.close}`
    );
    if (market.biweekly_anchor_date) {
      lines.push(`Cadence anchor (Berlin): ${market.biweekly_anchor_date}`);
    }
  } else if (mode === 'explicit_dates' && market.operating_dates?.length) {
    const sample = market.operating_dates.slice(0, 6).join(', ');
    const more =
      market.operating_dates.length > 6
        ? ` … +${market.operating_dates.length - 6} more`
        : '';
    lines.push(`Open only on listed dates: ${sample}${more}`);
    const days = Object.keys(market.weekly_schedule);
    for (const day of days) {
      const h = market.weekly_schedule[day];
      lines.push(`${day}: ${h.open}–${h.close} (when a listed date falls on ${day})`);
    }
  } else {
    const days = Object.keys(market.weekly_schedule);
    if (days.length === 0) return 'Hours not available';

    const grouped: { [hours: string]: string[] } = {};
    days.forEach((day) => {
      const hours = `${market.weekly_schedule[day].open}-${market.weekly_schedule[day].close}`;
      if (!grouped[hours]) grouped[hours] = [];
      grouped[hours].push(day);
    });

    lines.push(
      ...Object.entries(grouped).map(([hours, dayList]) => {
        const dayStr =
          dayList.length === 1 ? dayList[0] : `${dayList[0]}–${dayList[dayList.length - 1]}`;
        return `${dayStr}: ${hours}`;
      })
    );
  }

  if (market.schedule_source_note) {
    lines.push('');
    lines.push(`Note: ${market.schedule_source_note}`);
  }

  return lines.join('\n');
}
