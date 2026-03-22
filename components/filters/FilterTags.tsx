'use client';

import { FilterLayer } from '@/lib/types';
import { FILTER_LAYERS } from '@/lib/constants';
import { Button } from '@/components/ui/button';

interface FilterTagsProps {
  activeFilters: FilterLayer[];
  onFilterChange: (filters: FilterLayer[]) => void;
}

export default function FilterTags({ activeFilters, onFilterChange }: FilterTagsProps) {
  const toggleFilter = (filter: FilterLayer) => {
    if (activeFilters.includes(filter)) {
      onFilterChange(activeFilters.filter((f) => f !== filter));
    } else {
      onFilterChange([...activeFilters, filter]);
    }
  };

  const filters: FilterLayer[] = [
    'best-deals',
    'aesthetic',
    'tourist-chaos',
    'hidden-gems',
    'furniture',
    'clothes-vintage',
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {filters.map((filter) => {
        const config = FILTER_LAYERS[filter];
        const isActive = activeFilters.includes(filter);

        return (
          <Button
            key={filter}
            variant={isActive ? 'default' : 'outline'}
            size="sm"
            onClick={() => toggleFilter(filter)}
            className="text-xs h-8"
            title={config.description}
          >
            {config.label}
          </Button>
        );
      })}
    </div>
  );
}
