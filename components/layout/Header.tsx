'use client';

import { useEffect, useState } from 'react';

export default function Header() {
  const [time, setTime] = useState<string>('');
  const [dayLabel, setDayLabel] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Europe/Berlin',
        })
      );
      setDayLabel(
        now
          .toLocaleDateString('en-GB', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            timeZone: 'Europe/Berlin',
          })
          .toUpperCase()
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="relative border-b border-border bg-background">
      {/* decorative ruled line */}
      <div className="h-[6px] bg-[repeating-linear-gradient(90deg,var(--border)_0,var(--border)_6px,transparent_6px,transparent_12px)]" />

      <div className="container mx-auto px-4 py-5 max-w-4xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-accent text-lg leading-none hidden sm:inline">✦</span>
          <div className="min-w-0">
            <h1 className="font-serif text-2xl md:text-[28px] font-semibold leading-[1] tracking-tight text-foreground">
              Floh <span className="italic font-light text-accent">&amp;</span> Flow
            </h1>
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1.5 truncate">
              Berlin Fleamarket Almanack
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            {dayLabel}
          </span>
          <div className="flex items-center gap-1.5 border border-border px-2 py-0.5">
            <div className="w-1.5 h-1.5 bg-accent animate-live" />
            <span className="text-[10px] font-mono tabular-nums text-foreground">{time}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
