import Header from '@/components/layout/Header';
import { BERLIN_MARKETS } from '@/lib/constants';
import { notFound } from 'next/navigation';
import MarketDetailClient from './MarketDetailClient';

interface MarketPageProps {
  params: Promise<{ id: string }>;
}

export default async function MarketPage({ params }: MarketPageProps) {
  const { id } = await params;
  const market = BERLIN_MARKETS.find((m) => m.id === id);

  if (!market) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <MarketDetailClient market={market} />
      </main>
    </div>
  );
}
