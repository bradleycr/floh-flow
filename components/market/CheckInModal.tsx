'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface CheckInModalProps {
  marketName: string;
  onClose: () => void;
  onSubmit: (data: {
    crowd_level: 'low' | 'medium' | 'high';
    price_level: '€' | '€€' | '€€€';
    rating: number;
  }) => void;
  isLoading?: boolean;
}

export default function CheckInModal({
  marketName,
  onClose,
  onSubmit,
  isLoading = false,
}: CheckInModalProps) {
  const [crowdLevel, setCrowdLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [priceLevel, setPriceLevel] = useState<'€' | '€€' | '€€€'>('€€');
  const [rating, setRating] = useState(3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ crowd_level: crowdLevel, price_level: priceLevel, rating });
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Check In at {marketName}</DialogTitle>
          <DialogDescription>
            Help us and the community understand the current vibe. Takes 10 seconds.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Crowd Level */}
          <div className="space-y-3">
            <Label htmlFor="crowd">How crowded is it?</Label>
            <Select value={crowdLevel} onValueChange={(value: any) => setCrowdLevel(value)}>
              <SelectTrigger id="crowd">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Not crowded - plenty of space</SelectItem>
                <SelectItem value="medium">Moderate - normal Saturday vibes</SelectItem>
                <SelectItem value="high">Very crowded - shoulder to shoulder</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price Level */}
          <div className="space-y-3">
            <Label htmlFor="price">Price level seems...</Label>
            <Select value={priceLevel} onValueChange={(value: any) => setPriceLevel(value)}>
              <SelectTrigger id="price">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="€">Cheap - great deals</SelectItem>
                <SelectItem value="€€">Fair - average prices</SelectItem>
                <SelectItem value="€€€">Expensive - designer, premium items</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Hidden Gem Rating */}
          <div className="space-y-3">
            <Label>Is this a hidden gem? (1-5)</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setRating(num)}
                  className={`w-10 h-10 rounded border-2 font-semibold transition-colors ${
                    rating === num
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-foreground border-border hover:border-primary'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              5 = Hidden gem, 1 = Tourist trap
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Checking in...' : 'Check In'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
