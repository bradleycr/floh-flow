'use client';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">F</span>
          </div>
          <h1 className="text-xl font-bold text-foreground">Floh Flow</h1>
        </div>
        <p className="text-sm text-muted-foreground hidden sm:block">
          Berlin's Real-Time Flea Market Guide
        </p>
      </div>
    </header>
  );
}
