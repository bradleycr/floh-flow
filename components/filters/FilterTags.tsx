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
    <div className="flex items-center gap-2 flex-wrap">
      {filters.map((filter) => {
        const config = FILTER_LAYERS[filter];
        const isActive = activeFilters.includes(filter);

        return (
          <button
            key={filter}
            onClick={() => toggleFilter(filter)}
            className={`
              px-3 py-1.5 text-[11px] uppercase tracking-wide font-medium border transition-all
              ${isActive 
                ? 'bg-accent text-accent-foreground border-accent' 
                : 'bg-transparent text-muted-foreground border-border hover:border-foreground hover:text-foreground'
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
          className="px-2 py-1.5 text-[11px] uppercase tracking-wide text-muted-foreground hover:text-accent transition-colors"
        >
          Clear
        </button>
      )}
    </div>
  );
}
