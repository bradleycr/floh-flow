import { Market, StatusLabel, ConfidenceLevel } from '@/lib/types';

/**
 * Determine if a market is open based on its weekly schedule
 */
export function isMarketOpenNow(market: Market): {
  isOpen: boolean;
  statusLabel: StatusLabel;
  confidence: ConfidenceLevel;
} {
  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const currentDay = days[now.getDay()];
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const schedule = market.weekly_schedule[currentDay];

  if (!schedule) {
    // If no schedule for today, mark as LIKELY_OPEN if it's typically Sunday (for markets that operate Sundays)
    const hasWeekendMarket = Object.keys(market.weekly_schedule).some((day) =>
      ['Saturday', 'Sunday'].includes(day)
    );

    if (currentDay === 'Sunday' && hasWeekendMarket) {
      return {
        isOpen: true,
        statusLabel: 'LIKELY_OPEN',
        confidence: 'medium',
      };
    }

    return {
      isOpen: false,
      statusLabel: 'CLOSED',
      confidence: 'high',
    };
  }

  // Check if current time is within market hours
  const isOpen = currentTime >= schedule.open && currentTime <= schedule.close;

  return {
    isOpen,
    statusLabel: isOpen ? 'OPEN' : 'CLOSED',
    confidence: 'high',
  };
}

/**
 * Get human-readable operating hours for today
 */
export function getTodayHours(market: Market): string | null {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const currentDay = days[new Date().getDay()];

  const schedule = market.weekly_schedule[currentDay];
  if (!schedule) return null;

  return `${schedule.open} - ${schedule.close}`;
}

/**
 * Get next operating day and hours
 */
export function getNextOperatingDay(market: Market): { day: string; hours: string } | null {
  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  
  // Check the next 7 days
  for (let i = 1; i <= 7; i++) {
    const checkDate = new Date(now);
    checkDate.setDate(checkDate.getDate() + i);
    const dayName = days[checkDate.getDay()];

    const schedule = market.weekly_schedule[dayName];
    if (schedule) {
      return {
        day: dayName,
        hours: `${schedule.open} - ${schedule.close}`,
      };
    }
  }

  return null;
}

/**
 * Format market hours for display
 */
export function formatMarketHours(market: Market): string {
  const days = Object.keys(market.weekly_schedule);
  if (days.length === 0) return 'Hours not available';

  // Group consecutive days with same hours
  const grouped: { [hours: string]: string[] } = {};
  
  days.forEach((day) => {
    const hours = `${market.weekly_schedule[day].open}-${market.weekly_schedule[day].close}`;
    if (!grouped[hours]) {
      grouped[hours] = [];
    }
    grouped[hours].push(day);
  });

  return Object.entries(grouped)
    .map(([hours, dayList]) => {
      const dayStr = dayList.length === 1 ? dayList[0] : `${dayList[0]}-${dayList[dayList.length - 1]}`;
      return `${dayStr}: ${hours}`;
    })
    .join('\n');
}
