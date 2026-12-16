'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  Zap,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  Coins,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  Calendar,
  TrendingUp,
} from 'lucide-react';
import { DynamicMap } from '@/components/map/DynamicMap';
import { ChargerCard } from '@/components/explore/ChargerCard';
import { useVoltStore } from '@/lib/store';
import { AreaName } from '@/lib/types';

const POPULAR_LOCALITIES: { name: AreaName; coords: [number, number] }[] = [
  { name: 'Whitefield', coords: [12.9698, 77.7499] },
  { name: 'Koramangala', coords: [12.9352, 77.6245] },
  { name: 'Indiranagar', coords: [12.9719, 77.6412] },
  { name: 'HSR Layout', coords: [12.9116, 77.6389] },
  { name: 'Electronic City', coords: [12.8452, 77.6602] },
];

export default function HomePage() {
  const router = useRouter();
  const { chargers, resetFilters } = useVoltStore();
  const [selectedLocality, setSelectedLocality] = useState<string>('Whitefield');
  const [feedFilter, setFeedFilter] = useState<'All' | string>('All');
  const [flyCoords, setFlyCoords] = useState<[number, number] | null>([12.9698, 77.7499]);
  const [customSearch, setCustomSearch] = useState('');

  const handleLocalityClick = (item: { name: AreaName; coords: [number, number] }) => {
    setSelectedLocality(item.name);
    setFlyCoords(item.coords);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customSearch.trim()) {
      router.push(`/explore?q=${encodeURIComponent(customSearch.trim())}`);
    } else {
      router.push(`/explore?area=${encodeURIComponent(selectedLocality)}`);
    }
  };

  const featuredFeedChargers =
    feedFilter === 'All'
      ? chargers.slice(0, 6)
      : chargers.filter((c) => c.area === feedFilter).slice(0, 6);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-softgrey-border dark:border-softgrey-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Instant Search & Copy */}
            <div className="lg:col-span-6 space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-white dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark shadow-sm">
                <span className="w-2 h-2 rounded-full bg-electric animate-ping" />
                <span className="text-xs font-semibold text-charcoal-700 dark:text-charcoal-200">
                  Bengaluru P2P Charging Network
                </span>
              </div>

              {/* Headlines */}
              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-charcoal dark:text-white leading-[1.08]">
                  Charge anywhere. <br />
                  <span className="text-charcoal-500 dark:text-charcoal-400">
                    Share everywhere.
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-charcoal-600 dark:text-charcoal-300 max-w-xl leading-relaxed">
                  Your neighbourhood is your charging network. Rent verified private
                  driveways, apartment bays, and cafe chargers across Bengaluru.
                </p>
              </div>

              {/* Huge Location Search Box */}
              <div className="bg-white dark:bg-charcoal-900 p-2.5 sm:p-3 rounded-card border border-softgrey-border dark:border-softgrey-borderDark shadow-floating dark:shadow-floatingDark space-y-3">
                <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="flex-1 flex items-center gap-3 px-3.5 py-2.5 rounded-btn bg-offwhite-100 dark:bg-charcoal-800">
                    <Search className="w-5 h-5 text-charcoal-400 shrink-0" />
                    <input
                      type="text"
                      placeholder="Where do you need to charge?"
                      value={customSearch}
                      onChange={(e) => setCustomSearch(e.target.value)}
                      className="w-full bg-transparent text-sm sm:text-base text-charcoal dark:text-white placeholder:text-charcoal-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-btn bg-charcoal dark:bg-white text-white dark:text-charcoal font-semibold text-sm hover:opacity-95 transition-all flex items-center justify-center gap-2 shadow-sm shrink-0"
                  >
                    <span>Find a charger</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Popular Locality Chips that trigger map flyTo */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-0.5 no-scrollbar">
                  <span className="text-xs text-charcoal-400 font-medium shrink-0 mr-1">
                    Quick fly:
                  </span>
                  {POPULAR_LOCALITIES.map((loc) => {
                    const isSelected = selectedLocality === loc.name;
                    return (
                      <button
                        key={loc.name}
                        onClick={() => handleLocalityClick(loc)}
                        className={`px-3 py-1 rounded-pill text-xs font-medium whitespace-nowrap transition-all border ${
                          isSelected
                            ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-transparent shadow-xs'
                            : 'bg-transparent text-charcoal-600 dark:text-charcoal-300 border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400'
                        }`}
                      >
                        {loc.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions & secondary CTA */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/explore"
                  onClick={() => resetFilters()}
                  className="px-5 py-2.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Explore All {chargers.length} Chargers
                </Link>
                <Link
                  href="/host"
                  className="px-5 py-2.5 rounded-pill border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white font-semibold text-sm hover:border-charcoal-400 dark:hover:border-charcoal-500 transition-colors"
                >
                  List your charger →
                </Link>
              </div>
            </div>

            {/* Right Column: Live Map Preview */}
            <div className="lg:col-span-6">
              <div className="relative rounded-card overflow-hidden border border-softgrey-border dark:border-softgrey-borderDark shadow-floating dark:shadow-floatingDark h-[420px] sm:h-[480px]">
                <DynamicMap
                  chargers={chargers}
                  flyToCoords={flyCoords}
                  zoom={13}
                  className="w-full h-full"
                  onChargerClick={(charger) => {
                    router.push(`/chargers/${charger.id}`);
                  }}
                />

                {/* Floating Map Status Overlay */}
                <div className="absolute top-4 left-4 z-[400] bg-white/95 dark:bg-charcoal-900/95 backdrop-blur-md px-3.5 py-2 rounded-pill shadow-soft border border-softgrey-border dark:border-softgrey-borderDark flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-electric animate-pulse" />
                  <span className="text-xs font-semibold text-charcoal dark:text-white">
                    {chargers.length} active stations ready to book
                  </span>
                </div>

                {/* Bottom Map Hint */}
                <div className="absolute bottom-4 left-4 right-4 z-[400] bg-white/95 dark:bg-charcoal-900/95 backdrop-blur-md p-3 rounded-card shadow-soft border border-softgrey-border dark:border-softgrey-borderDark flex items-center justify-between text-xs">
                  <span className="text-charcoal-600 dark:text-charcoal-300 font-medium">
                    Selected hub: <strong className="text-charcoal dark:text-white">{selectedLocality}</strong>
                  </span>
                  <Link
                    href={`/explore?area=${encodeURIComponent(selectedLocality)}`}
                    className="text-electric font-semibold hover:underline flex items-center gap-1"
                  >
                    View list in {selectedLocality}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust & Safety Banner */}
      <section className="py-12 bg-white dark:bg-charcoal-900 border-b border-softgrey-border dark:border-softgrey-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-charcoal dark:text-white font-semibold text-sm">
                <ShieldCheck className="w-4 h-4 text-electric" />
                <span>Verified Hosts</span>
              </div>
              <p className="text-xs text-charcoal-500 dark:text-charcoal-400">
                Government ID & electrical earthing checked before listing.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-charcoal dark:text-white font-semibold text-sm">
                <KeyRound className="w-4 h-4 text-electric" />
                <span>6-Digit OTP Security</span>
              </div>
              <p className="text-xs text-charcoal-500 dark:text-charcoal-400">
                Unlock portico or garage gate with encrypted booking code.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-charcoal dark:text-white font-semibold text-sm">
                <Clock className="w-4 h-4 text-electric" />
                <span>Guaranteed Slots</span>
              </div>
              <p className="text-xs text-charcoal-500 dark:text-charcoal-400">
                Pure conflict prevention algorithm. No double-bookings ever.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-charcoal dark:text-white font-semibold text-sm">
                <Coins className="w-4 h-4 text-electric" />
                <span>Transparent Hourly Rates</span>
              </div>
              <p className="text-xs text-charcoal-500 dark:text-charcoal-400">
                Fixed hourly billing agreed upfront. No surge tariffs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Feature Step Cards: The Complete Platform Overview */}
      <section id="how-it-works" className="py-20 lg:py-28 border-b border-softgrey-border dark:border-softgrey-borderDark bg-offwhite dark:bg-charcoal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-white dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-electric" />
              <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-600 dark:text-charcoal-300">
                Platform Walkthrough
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-charcoal dark:text-white">
              Everything in 4 simple steps.
            </h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 text-sm sm:text-base leading-relaxed">
              How VoltShare connects Bengaluru drivers with verified private charger hosts from search to session.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1: Discover */}
            <div className="bg-white dark:bg-charcoal-900 p-6 rounded-card border border-softgrey-border dark:border-softgrey-borderDark flex flex-col justify-between space-y-6 hover:border-charcoal-400 dark:hover:border-charcoal-600 transition-all shadow-soft group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold font-mono tracking-tight bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white border border-softgrey-border dark:border-softgrey-borderDark">
                    STEP 01
                  </span>
                  <div className="w-9 h-9 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 flex items-center justify-center text-charcoal dark:text-white group-hover:bg-charcoal group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-charcoal transition-colors">
                    <Search className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-charcoal dark:text-white">
                    Find a Charger
                  </h3>
                  <p className="text-xs text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
                    Search 30+ verified private driveways, apartments, and cafes across Whitefield, Koramangala, and HSR. Filter by connector type, charging speed, and price.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Live Map Sync
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Type 2 / CCS2
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Verified Hosts
                  </span>
                </div>
              </div>

              <Link
                href="/explore"
                className="inline-flex items-center justify-between text-xs font-semibold text-charcoal dark:text-white group-hover:text-electric transition-colors pt-4 border-t border-softgrey-border/60 dark:border-softgrey-borderDark/60"
              >
                <span>Explore all 30 chargers</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Step 2: Reserve */}
            <div className="bg-white dark:bg-charcoal-900 p-6 rounded-card border border-softgrey-border dark:border-softgrey-borderDark flex flex-col justify-between space-y-6 hover:border-charcoal-400 dark:hover:border-charcoal-600 transition-all shadow-soft group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold font-mono tracking-tight bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white border border-softgrey-border dark:border-softgrey-borderDark">
                    STEP 02
                  </span>
                  <div className="w-9 h-9 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 flex items-center justify-center text-charcoal dark:text-white group-hover:bg-charcoal group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-charcoal transition-colors">
                    <Calendar className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-charcoal dark:text-white">
                    Reserve a Slot
                  </h3>
                  <p className="text-xs text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
                    Select your exact charging window. Built-in overlap prevention guarantees you never get double-booked, and generates an encrypted 6-digit OTP for gate entry.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Zero Conflicts
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    6-Digit OTP
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Fixed ₹/hr Rates
                  </span>
                </div>
              </div>

              <Link
                href="/book/ch-1"
                className="inline-flex items-center justify-between text-xs font-semibold text-charcoal dark:text-white group-hover:text-electric transition-colors pt-4 border-t border-softgrey-border/60 dark:border-softgrey-borderDark/60"
              >
                <span>Test slot booking</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Step 3: Charge */}
            <div className="bg-white dark:bg-charcoal-900 p-6 rounded-card border border-softgrey-border dark:border-softgrey-borderDark flex flex-col justify-between space-y-6 hover:border-charcoal-400 dark:hover:border-charcoal-600 transition-all shadow-soft group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold font-mono tracking-tight bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white border border-softgrey-border dark:border-softgrey-borderDark">
                    STEP 03
                  </span>
                  <div className="w-9 h-9 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 flex items-center justify-center text-charcoal dark:text-white group-hover:bg-charcoal group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-charcoal transition-colors">
                    <Zap className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-charcoal dark:text-white">
                    Plug In & Track Live
                  </h3>
                  <p className="text-xs text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
                    Plug into the host portico and monitor real-time charging progress. Features manual start/end confirmation, live countdown, digital tax receipts, and direct dispute filing.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Live kWh Feed
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Digital Invoices
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Dispute Protection
                  </span>
                </div>
              </div>

              <Link
                href="/dashboard"
                className="inline-flex items-center justify-between text-xs font-semibold text-charcoal dark:text-white group-hover:text-electric transition-colors pt-4 border-t border-softgrey-border/60 dark:border-softgrey-borderDark/60"
              >
                <span>Open driver dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Step 4: Host */}
            <div className="bg-white dark:bg-charcoal-900 p-6 rounded-card border border-softgrey-border dark:border-softgrey-borderDark flex flex-col justify-between space-y-6 hover:border-charcoal-400 dark:hover:border-charcoal-600 transition-all shadow-soft group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold font-mono tracking-tight bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white border border-softgrey-border dark:border-softgrey-borderDark">
                    STEP 04
                  </span>
                  <div className="w-9 h-9 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 flex items-center justify-center text-charcoal dark:text-white group-hover:bg-charcoal group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-charcoal transition-colors">
                    <Coins className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-charcoal dark:text-white">
                    Earn as a Host
                  </h3>
                  <p className="text-xs text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
                    Monetize your unused driveway wallbox into ₹8,000–₹18,000 monthly income. Set your weekly schedule, customize prices, and receive 90% direct bank payouts every Monday.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Dual-Slider Calc
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    90% Net Payout
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300">
                    Revenue Chart
                  </span>
                </div>
              </div>

              <Link
                href="/host"
                className="inline-flex items-center justify-between text-xs font-semibold text-charcoal dark:text-white group-hover:text-electric transition-colors pt-4 border-t border-softgrey-border/60 dark:border-softgrey-borderDark/60"
              >
                <span>Calculate host earnings</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Bengaluru Demo Feed */}
      <section id="demo-feed" className="py-16 lg:py-20 bg-white dark:bg-charcoal-900 border-b border-softgrey-border dark:border-softgrey-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark">
                <span className="w-1.5 h-1.5 rounded-full bg-electric" />
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-600 dark:text-charcoal-300">
                  Live Demo Feed
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-charcoal dark:text-white">
                Neighbourhood chargers ready to book
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-500 dark:text-charcoal-400">
                Sample verified driveways, apartment bays, and cafe wallboxes from our {chargers.length} simulated Bengaluru listings.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFeedFilter('All')}
                className={`px-3 py-1.5 rounded-pill text-xs font-semibold transition-all border ${
                  feedFilter === 'All'
                    ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-transparent'
                    : 'bg-transparent text-charcoal-600 dark:text-charcoal-300 border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400'
                }`}
              >
                All Hubs ({chargers.length})
              </button>
              {POPULAR_LOCALITIES.slice(0, 4).map((loc) => (
                <button
                  key={loc.name}
                  type="button"
                  onClick={() => setFeedFilter(loc.name)}
                  className={`px-3 py-1.5 rounded-pill text-xs font-medium transition-all border ${
                    feedFilter === loc.name
                      ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-transparent font-semibold'
                      : 'bg-transparent text-charcoal-600 dark:text-charcoal-300 border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400'
                  }`}
                >
                  {loc.name}
                </button>
              ))}
              <Link
                href="/explore"
                onClick={() => resetFilters()}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-electric hover:underline"
              >
                <span>View all {chargers.length}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredFeedChargers.map((charger) => (
              <ChargerCard key={charger.id} charger={charger} />
            ))}
          </div>
        </div>
      </section>

      {/* Host CTA Section */}
      <section className="py-20 bg-offwhite dark:bg-charcoal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-charcoal text-white dark:bg-charcoal-800 rounded-card p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="max-w-2xl space-y-6 relative z-10">
              <span className="text-xs uppercase tracking-widest font-semibold text-electric">
                Host Network
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                Got an EV charger at home? <br />
                Turn unused hours into ₹8,000–₹18,000/mo.
              </h2>
              <p className="text-charcoal-300 text-base leading-relaxed">
                Join homeowners, apartment associations, and cafes sharing their wallboxes with verified Bengaluru drivers. You set your hours, your price, and accept guests on your terms.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/host"
                  className="px-6 py-3 rounded-pill bg-electric hover:bg-electric-hover text-white font-semibold text-sm transition-colors flex items-center gap-2"
                >
                  <span>Calculate your earnings</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="px-6 py-3 rounded-pill border border-charcoal-600 text-white font-semibold text-sm hover:border-white transition-colors"
                >
                  Read host safeguards
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
