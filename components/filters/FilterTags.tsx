'use client';

import { FilterLayer } from '@/lib/types';
import { FILTER_LAYERS } from '@/lib/constants';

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
    'hidden-gems',
    'furniture',
    'clothes-vintage',
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      <span className="text-xs text-muted-foreground whitespace-nowrap">Filter:</span>
      {filters.map((filter) => {
        const config = FILTER_LAYERS[filter];
        const isActive = activeFilters.includes(filter);

        return (
          <button
            key={filter}
            onClick={() => toggleFilter(filter)}
            className={`
              px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all
              ${isActive 
                ? 'bg-accent text-accent-foreground' 
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }
            `}
            title={config.description}
          >
            {config.label}
          </button>
        );
      })}
      
      {activeFilters.length > 0 && (
        <button
          onClick={() => onFilterChange([])}
          className="px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Clear
        </button>
      )}
    </div>
  );
}
