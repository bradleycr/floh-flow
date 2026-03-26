'use client';

import { useEffect, useState } from 'react';

export default function Header() {
  const [time, setTime] = useState<string>('');
  const [day, setDay] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('de-DE', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      }));
      setDay(now.toLocaleDateString('de-DE', { weekday: 'short' }).toUpperCase());
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-3xl">
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold tracking-tighter text-foreground uppercase">
            Floh
          </span>
          <span className="text-lg font-light tracking-tighter text-accent uppercase">
            Flow
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <span>{day}</span>
            <span className="text-foreground">{time}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-accent/10 rounded">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-live" />
            <span className="text-[10px] font-medium text-accent uppercase tracking-wider">Live</span>
          </div>
        </div>
      </div>
    </header>
  );
}
