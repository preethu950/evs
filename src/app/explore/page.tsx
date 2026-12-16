'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Search,
  List,
  Map as MapIcon,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { FilterBar } from '@/components/explore/FilterBar';
import { ChargerCard } from '@/components/explore/ChargerCard';
import { DynamicMap } from '@/components/map/DynamicMap';
import { AreaName, Charger } from '@/lib/types';

const AREA_CENTERS: Record<AreaName | 'All', [number, number]> = {
  All: [12.95, 77.67],
  Whitefield: [12.9698, 77.7499],
  Koramangala: [12.9352, 77.6245],
  Indiranagar: [12.9719, 77.6412],
  'HSR Layout': [12.9116, 77.6389],
  'Electronic City': [12.8452, 77.6602],
  'Sarjapur Road': [12.9102, 77.6761],
  Marathahalli: [12.9592, 77.6974],
};

function matchesQuery(charger: Charger, rawQuery: string): boolean {
  const normalized = rawQuery
    .toLowerCase()
    .trim()
    .replace(/\bbangalore\b/g, 'bengaluru')
    .replace(/\be-?city\b/g, 'electronic city');

  if (!normalized) return true;

  const haystack = [
    charger.title,
    charger.tagline,
    charger.area,
    charger.address,
    charger.connectorType,
    charger.locationType,
    charger.host.name,
    `${charger.powerKw} kw`,
    `${charger.powerKw}kw`,
    charger.amenities.join(' '),
  ]
    .join(' ')
    .toLowerCase();

  if (haystack.includes(normalized)) return true;

  const tokens = normalized.split(/\s+/).filter(Boolean);
  return tokens.every((token) => haystack.includes(token));
}

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    chargers,
    filters,
    setSelectedArea,
    setSearchQuery,
    resetFilters,
    setSelectedChargerId,
  } = useVoltStore();

  const [mobileView, setMobileView] = useState<'split' | 'list' | 'map'>('split');
  const [flyCoords, setFlyCoords] = useState<[number, number] | null>(null);

  // Sync URL search params on mount/change without leaving stale cross-filters
  useEffect(() => {
    const areaParam = searchParams.get('area') as AreaName | null;
    const qParam = searchParams.get('q');
    if (areaParam) {
      setSelectedArea(areaParam);
      setSearchQuery(qParam || '');
    } else if (qParam) {
      setSelectedArea('All');
      setSearchQuery(qParam);
    }
  }, [searchParams, setSelectedArea, setSearchQuery]);

  // Smoothly fly map when selected locality changes
  useEffect(() => {
    const target = AREA_CENTERS[filters.selectedArea];
    if (target) {
      setFlyCoords(target);
    }
  }, [filters.selectedArea]);

  // Filter computation
  const filteredChargers = useMemo(() => {
    return chargers.filter((c) => {
      // Area match
      if (filters.selectedArea !== 'All' && c.area !== filters.selectedArea) {
        return false;
      }

      // Query search match
      if (filters.searchQuery.trim() && !matchesQuery(c, filters.searchQuery)) {
        return false;
      }

      // Connector types match
      if (
        filters.connectorTypes.length > 0 &&
        !filters.connectorTypes.includes(c.connectorType)
      ) {
        return false;
      }

      // Power ratings match
      if (
        filters.powerRatings.length > 0 &&
        !filters.powerRatings.includes(c.powerKw)
      ) {
        return false;
      }

      // Max price match
      if (c.ratePerHour > filters.maxPrice) {
        return false;
      }

      // Verified host only
      if (filters.onlyVerified && !c.host.verified) {
        return false;
      }

      // Instant book only
      if (filters.instantBookOnly && !c.instantBook) {
        return false;
      }

      return true;
    });
  }, [chargers, filters]);

  const handleResetAll = () => {
    resetFilters();
    router.replace('/explore');
  };

  // Handle pin click on map: scroll list to card
  const handleMapPinClick = (charger: Charger) => {
    setSelectedChargerId(charger.id);
    const cardEl = document.getElementById(`charger-card-${charger.id}`);
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-[calc(100vh-64px)]">
      {/* Top Filter Bar */}
      <FilterBar />

      {/* Main Split Layout */}
      <div className="flex-1 flex flex-col lg:flex-row relative">
        {/* Left Side: Scrollable Listing (Desktop) / Mobile List View */}
        <div
          className={`w-full lg:w-[55%] xl:w-[50%] p-4 sm:p-6 overflow-y-auto lg:h-[calc(100vh-125px)] ${
            mobileView === 'map' ? 'hidden lg:block' : 'block'
          }`}
        >
          {/* Header summary */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-charcoal dark:text-white">
                {filters.selectedArea === 'All'
                  ? 'All Bengaluru EV Chargers'
                  : `Chargers in ${filters.selectedArea}`}
              </h1>
              <p className="text-xs text-charcoal-500 dark:text-charcoal-400 mt-0.5">
                Showing {filteredChargers.length} of {chargers.length} demo chargers available to reserve
              </p>
            </div>
          </div>

          {/* Grid of Cards */}
          {filteredChargers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredChargers.map((charger) => (
                <ChargerCard key={charger.id} charger={charger} />
              ))}
            </div>
          ) : (
            /* Empty State with 1-Click Reset + Recommended Demo Feed */
            <div className="space-y-6 my-4">
              <div className="p-8 text-center bg-white dark:bg-charcoal-900 rounded-card border border-softgrey-border dark:border-softgrey-borderDark space-y-4">
                <div className="w-11 h-11 rounded-full bg-offwhite-200 dark:bg-charcoal-800 text-charcoal-400 flex items-center justify-center mx-auto">
                  <Search className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-base text-charcoal dark:text-white">
                    No exact matches for your current filters
                  </h3>
                  <p className="text-xs text-charcoal-500 dark:text-charcoal-400 max-w-sm mx-auto">
                    Reset your search or connector filters to browse all {chargers.length} Bengaluru demo chargers, or pick from popular stations below.
                  </p>
                </div>
                <button
                  onClick={handleResetAll}
                  className="px-4 py-2 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Show all {chargers.length} demo chargers
                </button>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400">
                  Featured Bengaluru Demo Stations
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {chargers.slice(0, 4).map((charger) => (
                    <ChargerCard key={charger.id} charger={charger} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Sticky Full-Height Map (Desktop) / Mobile Map View */}
        <div
          className={`w-full lg:w-[45%] xl:w-[50%] lg:h-[calc(100vh-125px)] lg:sticky lg:top-[125px] ${
            mobileView === 'list' ? 'hidden lg:block' : 'h-[60vh] lg:h-auto block'
          }`}
        >
          <DynamicMap
            chargers={filteredChargers.length > 0 ? filteredChargers : chargers}
            onChargerClick={handleMapPinClick}
            flyToCoords={flyCoords}
            className="w-full h-full min-h-[350px] lg:min-h-full"
          />
        </div>
      </div>

      {/* Mobile Floating View Switcher Toggle Pill */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-charcoal text-white dark:bg-white dark:text-charcoal px-4 py-2.5 rounded-pill shadow-floating dark:shadow-floatingDark flex items-center gap-3 text-xs font-semibold">
          <button
            onClick={() => setMobileView('map')}
            className={`flex items-center gap-1.5 transition-opacity ${
              mobileView === 'map' ? 'opacity-100 font-bold' : 'opacity-60'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Map</span>
          </button>
          <div className="w-px h-3.5 bg-white/30 dark:bg-charcoal/30" />
          <button
            onClick={() => setMobileView('list')}
            className={`flex items-center gap-1.5 transition-opacity ${
              mobileView === 'list' ? 'opacity-100 font-bold' : 'opacity-60'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>List ({filteredChargers.length})</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center min-h-[500px]">
          <div className="flex flex-col items-center gap-2 text-charcoal-400">
            <div className="w-6 h-6 border-2 border-electric border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-medium">Loading chargers...</span>
          </div>
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
