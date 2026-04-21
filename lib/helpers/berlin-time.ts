/**
 * Calendar math in Europe/Berlin (floh markets care about local dates, not UTC).
 */

const BERLIN = 'Europe/Berlin';

const WEEKDAY_SHORT: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/** YYYY-MM-DD for the instant `d` on the Berlin wall calendar. */
export function berlinCalendarKey(d: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: BERLIN,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(d);
  const y = parts.find((p) => p.type === 'year')?.value ?? '';
  const m = parts.find((p) => p.type === 'month')?.value ?? '';
  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  return `${y}-${m}-${day}`;
}

/** 1–12, Berlin calendar month for `d`. */
export function getBerlinMonth(d: Date): number {
  const m = new Intl.DateTimeFormat('en-GB', {
    timeZone: BERLIN,
    month: 'numeric',
  }).format(d);
  return parseInt(m, 10);
}

export function berlinTodayKey(): string {
  return berlinCalendarKey(new Date());
}

/** Weekday index 0 Sun … 6 Sat for this Berlin calendar day (YYYY-MM-DD). */
export function berlinWeekdayIndexFromYmd(ymd: string): number {
  const [y, mo, d] = ymd.split('-').map(Number);
  const t = new Date(Date.UTC(y, mo - 1, d, 12, 0, 0));
  const short = new Intl.DateTimeFormat('en-US', {
    timeZone: BERLIN,
    weekday: 'short',
  }).format(t);
  return WEEKDAY_SHORT[short] ?? 0;
}

/** Add signed calendar days to a Berlin YMD (handles month/year rollover). */
export function addBerlinYmdDays(ymd: string, deltaDays: number): string {
  const [y, mo, d] = ymd.split('-').map(Number);
  const t = Date.UTC(y, mo - 1, d + deltaDays);
  return berlinCalendarKey(new Date(t));
}

/** Stable Date for display / filtering (noon UTC from YMD keeps Berlin day stable). */
export function berlinYmdToDate(ymd: string): Date {
  const [y, mo, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, mo - 1, d, 12, 0, 0));
}
