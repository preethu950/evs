'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  MapPin,
  SlidersHorizontal,
  Search,
  Zap,
  List,
  Map as MapIcon,
  ChevronUp,
  X,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { FilterBar } from '@/components/explore/FilterBar';
import { ChargerCard } from '@/components/explore/ChargerCard';
import { DynamicMap } from '@/components/map/DynamicMap';
import { AreaName, Charger } from '@/lib/types';

function ExploreContent() {
  const searchParams = useSearchParams();
  const {
    chargers,
    filters,
    setSelectedArea,
    setSearchQuery,
    selectedChargerId,
    setSelectedChargerId,
  } = useVoltStore();

  const [mobileView, setMobileView] = useState<'split' | 'list' | 'map'>('split');
  const [flyCoords, setFlyCoords] = useState<[number, number] | null>(null);

  // Sync URL search params on mount
  useEffect(() => {
    const areaParam = searchParams.get('area') as AreaName | null;
    const qParam = searchParams.get('q');
    if (areaParam) {
      setSelectedArea(areaParam);
    }
    if (qParam) {
      setSearchQuery(qParam);
    }
  }, [searchParams, setSelectedArea, setSearchQuery]);

  // Filter computation
  const filteredChargers = useMemo(() => {
    return chargers.filter((c) => {
      // Area match
      if (filters.selectedArea !== 'All' && c.area !== filters.selectedArea) {
        return false;
      }

      // Query search match
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const matches =
          c.title.toLowerCase().includes(q) ||
          c.area.toLowerCase().includes(q) ||
          c.address.toLowerCase().includes(q) ||
          c.connectorType.toLowerCase().includes(q);
        if (!matches) return false;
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
                Showing {filteredChargers.length} private & commercial chargers available to reserve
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
            /* Empty State */
            <div className="p-12 text-center bg-white dark:bg-charcoal-900 rounded-card border border-softgrey-border dark:border-softgrey-borderDark space-y-4 my-8">
              <div className="w-12 h-12 rounded-full bg-offwhite-200 dark:bg-charcoal-800 text-charcoal-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-base text-charcoal dark:text-white">
                  No chargers found
                </h3>
                <p className="text-xs text-charcoal-500 dark:text-charcoal-400 max-w-sm mx-auto">
                  Try adjusting your connector or price filters, or search across all Bengaluru localities.
                </p>
              </div>
              <button
                onClick={() => setSelectedArea('All')}
                className="px-4 py-2 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-xs font-semibold"
              >
                Reset locality filter
              </button>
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
            chargers={filteredChargers}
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
