'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import MarketDetail from '@/components/market/MarketDetail';
import CheckInModal from '@/components/market/CheckInModal';
import { BERLIN_MARKETS } from '@/lib/constants';
import { notFound } from 'next/navigation';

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
      <main className="container mx-auto px-4 py-8">
        <MarketDetailPageContent market={market} />
      </main>
    </div>
  );
}

function MarketDetailPageContent({ market }: { market: any }) {
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCheckIn = async (data: {
    crowd_level: 'low' | 'medium' | 'high';
    price_level: '€' | '€€' | '€€€';
    rating: number;
  }) => {
    setIsSubmitting(true);
    try {
      // TODO: Send to API
      console.log('[v0] Check-in submitted:', { market_id: market.id, ...data });
      setShowCheckInModal(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <MarketDetail
        market={market}
        onCheckIn={() => setShowCheckInModal(true)}
      />

      {showCheckInModal && (
        <CheckInModal
          marketName={market.name}
          onClose={() => setShowCheckInModal(false)}
          onSubmit={handleCheckIn}
          isLoading={isSubmitting}
        />
      )}
    </>
  );
}
