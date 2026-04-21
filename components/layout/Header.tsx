'use client';

/**
 * Header
 *
 * The masthead of the almanack. The wordmark on the left is always a
 * living door back to the homepage — no matter where in the app you are,
 * a click on "Floh & Flow" brings you home.
 *
 * On the right: a live Berlin clock with a small beating indicator,
 * mirroring the "is the city awake?" feel of the rest of the app.
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';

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
        {/* Wordmark — always returns to home. */}
        <Link
          href="/"
          aria-label="Floh & Flow — back to homepage"
          className="group flex items-center gap-3 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="text-accent text-lg leading-none hidden sm:inline transition-transform group-hover:rotate-12">
            ✦
          </span>
          <div className="min-w-0">
            <h1 className="font-serif text-2xl md:text-[28px] font-semibold leading-[1] tracking-tight text-foreground transition-colors group-hover:text-accent">
              Floh <span className="italic font-light text-accent">&amp;</span> Flow
            </h1>
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1.5 truncate">
              Berlin Fleamarket Almanack
            </p>
          </div>
        </Link>

        <div className="flex flex-col items-end gap-1">
          <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            {dayLabel}
          </span>
          <div className="flex items-center gap-1.5 border border-border px-2 py-0.5">
            <div className="w-1.5 h-1.5 bg-accent animate-live" />
            <span className="text-[10px] font-mono tabular-nums text-foreground">
              {time}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
