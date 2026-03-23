'use client';

export default function Header() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('de-DE', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });
  const dayString = now.toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold tracking-tight text-foreground">
            floh<span className="text-accent">flow</span>
          </span>
          <span className="text-xs text-muted-foreground hidden sm:block">berlin</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-mono text-foreground">{timeString}</p>
            <p className="text-xs text-muted-foreground">{dayString}</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" title="Live" />
        </div>
      </div>
    </header>
  );
}
