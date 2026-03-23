'use client';

import { useState } from 'react';
import MarketDetail from '@/components/market/MarketDetail';
import CheckInModal from '@/components/market/CheckInModal';
import { Market } from '@/lib/types';

interface MarketDetailClientProps {
  market: Market;
}

export default function MarketDetailClient({ market }: MarketDetailClientProps) {
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCheckIn = async (data: {
    crowd_level: 'low' | 'medium' | 'high';
    price_level: '$' | '$$' | '$$$';
    rating: number;
  }) => {
    setIsSubmitting(true);
    try {
      await fetch('/api/check-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ market_id: market.id, ...data }),
      });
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
