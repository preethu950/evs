'use client';

import React from 'react';
import Link from 'next/link';
import {
  Zap,
  Star,
  ShieldCheck,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Charger } from '@/lib/types';
import { useVoltStore } from '@/lib/store';
import { cn } from '@/lib/utils';

interface ChargerCardProps {
  charger: Charger;
  compact?: boolean;
}

export const ChargerCard: React.FC<ChargerCardProps> = ({ charger, compact = false }) => {
  const {
    selectedChargerId,
    hoveredChargerId,
    setSelectedChargerId,
    setHoveredChargerId,
  } = useVoltStore();

  const isSelected = selectedChargerId === charger.id;
  const isHovered = hoveredChargerId === charger.id;

  return (
    <div
      id={`charger-card-${charger.id}`}
      onMouseEnter={() => setHoveredChargerId(charger.id)}
      onMouseLeave={() => setHoveredChargerId(null)}
      onClick={() => setSelectedChargerId(charger.id)}
      className={cn(
        "group relative bg-white dark:bg-charcoal-900 rounded-card border transition-all duration-200 overflow-hidden flex flex-col",
        isSelected || isHovered
          ? "border-charcoal dark:border-white shadow-floating dark:shadow-floatingDark ring-1 ring-charcoal/10 dark:ring-white/10"
          : "border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-300 dark:hover:border-charcoal-600 shadow-soft"
      )}
    >
      {/* Photo with Overlay Pills */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-offwhite-200 dark:bg-charcoal-800">
        <img
          src={charger.photos[0]}
          alt={charger.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            // Elegant fallback to clean architectural placeholder
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80';
          }}
        />

        {/* Top left spec badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
          <span className="px-2.5 py-1 rounded-pill bg-charcoal/90 text-white backdrop-blur-md text-[11px] font-semibold flex items-center gap-1 shadow-sm">
            <Zap className="w-3 h-3 text-electric fill-electric" />
            {charger.powerKw} kW
          </span>
          <span className="px-2.5 py-1 rounded-pill bg-white/90 text-charcoal dark:bg-charcoal-900/90 dark:text-white backdrop-blur-md text-[11px] font-medium shadow-sm">
            {charger.connectorType}
          </span>
        </div>

        {/* Top right host badge */}
        {charger.host.verified && (
          <div className="absolute top-2.5 right-2.5 z-10">
            <span className="px-2 py-1 rounded-pill bg-white/95 dark:bg-charcoal-900/95 backdrop-blur-md text-[11px] font-medium text-charcoal dark:text-white flex items-center gap-1 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-electric" />
              Verified
            </span>
          </div>
        )}

        {/* Bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

        {/* Location type tag on photo bottom */}
        <div className="absolute bottom-2 left-2.5 text-[11px] font-medium text-white/90 drop-shadow-sm">
          {charger.locationType} • {charger.parkingType}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Rating & Area */}
          <div className="flex items-center justify-between text-xs text-charcoal-500 dark:text-charcoal-400 mb-1">
            <span className="flex items-center gap-1 font-semibold text-charcoal dark:text-white">
              <MapPin className="w-3.5 h-3.5 text-electric" />
              {charger.area}
            </span>
            <span className="flex items-center gap-1 font-medium">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <strong className="text-charcoal dark:text-white">{charger.host.rating}</strong>
              <span>({charger.host.reviewCount})</span>
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-base text-charcoal dark:text-white group-hover:text-charcoal-600 dark:group-hover:text-offwhite-200 transition-colors line-clamp-1">
            {charger.title}
          </h3>

          <p className="text-xs text-charcoal-500 dark:text-charcoal-400 line-clamp-1 mt-0.5">
            {charger.tagline}
          </p>
        </div>

        {/* Price & Action Footer */}
        <div className="pt-3 border-t border-softgrey-border dark:border-softgrey-borderDark flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-charcoal dark:text-white">
                ₹{charger.ratePerHour}
              </span>
              <span className="text-xs text-charcoal-400">/ hour</span>
            </div>
            {charger.instantBook && (
              <span className="text-[10px] text-electric font-semibold flex items-center gap-0.5">
                <Sparkles className="w-2.5 h-2.5" /> Instant Confirmation
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/chargers/${charger.id}`}
              className="px-3.5 py-1.5 rounded-pill text-xs font-semibold bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white hover:bg-charcoal hover:text-white dark:hover:bg-white dark:hover:text-charcoal transition-colors"
            >
              Details
            </Link>
            <Link
              href={`/book/${charger.id}`}
              className="px-3.5 py-1.5 rounded-pill text-xs font-semibold bg-charcoal dark:bg-white text-white dark:text-charcoal hover:opacity-90 transition-opacity flex items-center gap-1"
            >
              <span>Book</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
