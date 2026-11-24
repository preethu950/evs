'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  MapPin,
  Zap,
  ShieldCheck,
  PlusCircle,
  Clock,
  X,
  Compass,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { AreaName, ConnectorType } from '@/lib/types';

const BANGALORE_AREAS: AreaName[] = [
  'Whitefield',
  'Koramangala',
  'Indiranagar',
  'HSR Layout',
  'Electronic City',
  'Sarjapur Road',
  'Marathahalli',
];

export const CommandPalette: React.FC = () => {
  const router = useRouter();
  const {
    isCommandPaletteOpen,
    setCommandPaletteOpen,
    chargers,
    setSelectedArea,
    toggleConnectorType,
  } = useVoltStore();

  const [query, setQuery] = useState('');

  // Handle Cmd+K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  // Filtered results
  const filteredAreas = useMemo(() => {
    if (!query) return BANGALORE_AREAS;
    return BANGALORE_AREAS.filter((area) =>
      area.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const filteredChargers = useMemo(() => {
    if (!query) return chargers.slice(0, 4);
    return chargers
      .filter(
        (c) =>
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.area.toLowerCase().includes(query.toLowerCase()) ||
          c.connectorType.toLowerCase().includes(query.toLowerCase())
      )
      .slice(0, 6);
  }, [query, chargers]);

  if (!isCommandPaletteOpen) return null;

  const handleSelectArea = (area: AreaName) => {
    setSelectedArea(area);
    setCommandPaletteOpen(false);
    router.push(`/explore?area=${encodeURIComponent(area)}`);
  };

  const handleSelectCharger = (chargerId: string) => {
    setCommandPaletteOpen(false);
    router.push(`/chargers/${chargerId}`);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-charcoal/60 dark:bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl bg-white dark:bg-charcoal-900 rounded-card shadow-floating dark:shadow-floatingDark border border-softgrey-border dark:border-softgrey-borderDark overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-softgrey-border dark:border-softgrey-borderDark">
          <Search className="w-5 h-5 text-charcoal-400" />
          <input
            autoFocus
            type="text"
            placeholder="Search localities, connectors or chargers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm md:text-base text-charcoal dark:text-white placeholder:text-charcoal-400 focus:outline-none"
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="p-1 text-charcoal-400 hover:text-charcoal dark:hover:text-white rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-4">
          {/* Areas Section */}
          <div>
            <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
              Bengaluru Localities
            </div>
            <div className="grid grid-cols-2 gap-1 mt-1">
              {filteredAreas.map((area) => (
                <button
                  key={area}
                  onClick={() => handleSelectArea(area)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-left text-charcoal-700 dark:text-charcoal-200 hover:bg-offwhite-200 dark:hover:bg-charcoal-800 rounded-btn transition-colors group"
                >
                  <MapPin className="w-4 h-4 text-charcoal-400 group-hover:text-electric transition-colors" />
                  <span>{area}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Filters */}
          <div>
            <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
              Quick Filter Shortcuts
            </div>
            <div className="flex flex-wrap gap-1.5 px-3 py-1">
              {(['CCS2', 'Type 2', 'CHAdeMO', '3-Pin 16A'] as ConnectorType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    toggleConnectorType(type);
                    setCommandPaletteOpen(false);
                    router.push('/explore');
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-pill bg-offwhite-200 dark:bg-charcoal-800 hover:bg-charcoal hover:text-white dark:hover:bg-white dark:hover:text-charcoal transition-colors"
                >
                  <Zap className="w-3 h-3 text-electric" />
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Charger Listings */}
          <div>
            <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
              Featured Chargers
            </div>
            <div className="space-y-1 mt-1">
              {filteredChargers.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleSelectCharger(c.id)}
                  className="w-full flex items-center justify-between px-3 py-2 text-left rounded-btn hover:bg-offwhite-200 dark:hover:bg-charcoal-800 transition-colors group"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="w-7 h-7 rounded bg-electric-subtle dark:bg-electric-subtleDark text-electric flex items-center justify-center shrink-0">
                      <Zap className="w-3.5 h-3.5" />
                    </div>
                    <div className="truncate">
                      <div className="text-sm font-medium text-charcoal dark:text-white truncate">
                        {c.title}
                      </div>
                      <div className="text-xs text-charcoal-400 truncate">
                        {c.area} • {c.powerKw} kW {c.connectorType}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-charcoal dark:text-charcoal-300 shrink-0 ml-2">
                    ₹{c.ratePerHour}/hr
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-softgrey-border dark:border-softgrey-borderDark bg-offwhite dark:bg-charcoal-950 flex items-center justify-between text-[11px] text-charcoal-400">
          <span>Navigate with arrow keys or click</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
