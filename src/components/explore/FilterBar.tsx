'use client';

import React from 'react';
import {
  RotateCcw,
  ShieldCheck,
  Search,
  X,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { AreaName, ConnectorType, PowerRating } from '@/lib/types';

const BANGALORE_AREAS: (AreaName | 'All')[] = [
  'All',
  'Whitefield',
  'Koramangala',
  'Indiranagar',
  'HSR Layout',
  'Electronic City',
  'Sarjapur Road',
  'Marathahalli',
];

const CONNECTORS: ConnectorType[] = ['Type 2', 'CCS2', 'CHAdeMO', '3-Pin 16A'];
const POWERS: PowerRating[] = [3.3, 7.4, 11, 22];

export const FilterBar: React.FC = () => {
  const {
    filters,
    setSearchQuery,
    setSelectedArea,
    toggleConnectorType,
    togglePowerRating,
    setMaxPrice,
    setOnlyVerified,
    setInstantBookOnly,
    resetFilters,
  } = useVoltStore();

  const activeFiltersCount =
    (filters.searchQuery.trim() ? 1 : 0) +
    (filters.selectedArea !== 'All' ? 1 : 0) +
    filters.connectorTypes.length +
    filters.powerRatings.length +
    (filters.onlyVerified ? 1 : 0) +
    (filters.instantBookOnly ? 1 : 0) +
    (filters.availableNowOnly ? 1 : 0) +
    (filters.maxPrice < 300 ? 1 : 0);

  return (
    <div className="bg-white dark:bg-charcoal-900 border-b border-softgrey-border dark:border-softgrey-borderDark py-3 px-4 sm:px-6 sticky top-16 z-30 shadow-xs">
      <div className="flex flex-col gap-3">
        {/* Top Row: Inline Search, Localities & Reset */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search area, station, Type 2..."
              aria-label="Search chargers"
              className="w-full pl-8 pr-7 py-1.5 rounded-pill text-xs bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal dark:focus:border-white"
            />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Locality Selector Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {BANGALORE_AREAS.map((area) => {
              const isSelected = filters.selectedArea === area;
              return (
                <button
                  key={area}
                  onClick={() => setSelectedArea(area)}
                  className={`px-3 py-1 rounded-pill text-xs font-medium transition-all shrink-0 border ${
                    isSelected
                      ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-transparent shadow-xs'
                      : 'bg-transparent text-charcoal-600 dark:text-charcoal-300 border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400'
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>

          {/* Reset Filters */}
          {activeFiltersCount > 0 && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs font-medium text-charcoal-600 dark:text-charcoal-300 hover:text-charcoal dark:hover:text-white shrink-0 md:ml-auto"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset ({activeFiltersCount})</span>
            </button>
          )}
        </div>

        {/* Bottom Row: Detailed Spec Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-softgrey-border/50 dark:border-softgrey-borderDark/50 text-xs">
          {/* Connector Chips */}
          <div className="flex items-center gap-1">
            <span className="text-[11px] font-semibold text-charcoal-400 mr-1 uppercase tracking-wider">
              Connector:
            </span>
            {CONNECTORS.map((c) => {
              const isSelected = filters.connectorTypes.includes(c);
              return (
                <button
                  key={c}
                  onClick={() => toggleConnectorType(c)}
                  className={`px-2.5 py-0.5 rounded-pill text-xs transition-colors border ${
                    isSelected
                      ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-charcoal dark:border-white font-semibold'
                      : 'bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300 border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <div className="h-4 w-px bg-softgrey-border dark:bg-softgrey-borderDark mx-1 hidden sm:block" />

          {/* Power Rating Chips */}
          <div className="flex items-center gap-1">
            <span className="text-[11px] font-semibold text-charcoal-400 mr-1 uppercase tracking-wider">
              Power:
            </span>
            {POWERS.map((kw) => {
              const isSelected = filters.powerRatings.includes(kw);
              return (
                <button
                  key={kw}
                  onClick={() => togglePowerRating(kw)}
                  className={`px-2 py-0.5 rounded-pill text-xs transition-colors border ${
                    isSelected
                      ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-charcoal dark:border-white font-semibold'
                      : 'bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300 border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400'
                  }`}
                >
                  {kw} kW
                </button>
              );
            })}
          </div>

          <div className="h-4 w-px bg-softgrey-border dark:bg-softgrey-borderDark mx-1 hidden md:block" />

          {/* Verified Hosts Toggle */}
          <button
            onClick={() => setOnlyVerified(!filters.onlyVerified)}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded-pill text-xs transition-colors border ${
              filters.onlyVerified
                ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-charcoal dark:border-white font-semibold'
                : 'bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300 border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400'
            }`}
          >
            <ShieldCheck className="w-3 h-3 text-electric" />
            <span>Verified only</span>
          </button>

          {/* Instant Book Toggle */}
          <button
            onClick={() => setInstantBookOnly(!filters.instantBookOnly)}
            className={`px-2.5 py-0.5 rounded-pill text-xs transition-colors border ${
              filters.instantBookOnly
                ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-charcoal dark:border-white font-semibold'
                : 'bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300 border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400'
            }`}
          >
            ⚡ Instant Book
          </button>

          {/* Price Range Slider */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-[11px] text-charcoal-400">Max: ₹{filters.maxPrice}/hr</span>
            <input
              type="range"
              min="80"
              max="300"
              step="10"
              value={filters.maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-20 sm:w-24 accent-electric cursor-pointer h-1.5 bg-softgrey-border dark:bg-charcoal-700 rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
