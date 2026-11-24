'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Zap,
  Search,
  Command,
  Moon,
  Sun,
  ShieldCheck,
  Compass,
  PlusCircle,
  User,
  SlidersHorizontal,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const {
    isDarkMode,
    toggleDarkMode,
    setCommandPaletteOpen,
    activeSession,
    bookings,
  } = useVoltStore();

  const activeBookingsCount = bookings.filter(
    (b) => b.status === 'confirmed' || b.status === 'active'
  ).length;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-softgrey-border dark:border-softgrey-borderDark bg-offwhite/90 dark:bg-charcoal-950/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-electric rounded-lg py-1 px-1.5"
          >
            <div className="w-8 h-8 rounded-lg bg-charcoal text-white dark:bg-white dark:text-charcoal flex items-center justify-center transition-transform group-hover:scale-105">
              <Zap className="w-4 h-4 fill-current text-electric" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold tracking-tight text-lg text-charcoal dark:text-white leading-none">
                VoltShare
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-charcoal-400 dark:text-charcoal-300">
                Bengaluru P2P
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/explore"
              className={cn(
                "px-3 py-1.5 rounded-pill text-sm font-medium transition-colors",
                pathname === "/explore"
                  ? "bg-charcoal text-white dark:bg-white dark:text-charcoal"
                  : "text-charcoal-600 dark:text-charcoal-300 hover:text-charcoal dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              Explore
            </Link>
            <Link
              href="/how-it-works"
              className={cn(
                "px-3 py-1.5 rounded-pill text-sm font-medium transition-colors",
                pathname === "/how-it-works"
                  ? "bg-charcoal text-white dark:bg-white dark:text-charcoal"
                  : "text-charcoal-600 dark:text-charcoal-300 hover:text-charcoal dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              Trust & Safety
            </Link>
            <Link
              href="/host"
              className={cn(
                "px-3 py-1.5 rounded-pill text-sm font-medium transition-colors flex items-center gap-1.5",
                pathname === "/host"
                  ? "bg-charcoal text-white dark:bg-white dark:text-charcoal"
                  : "text-charcoal-600 dark:text-charcoal-300 hover:text-charcoal dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              <PlusCircle className="w-3.5 h-3.5" />
              List Your Charger
            </Link>
          </nav>
        </div>

        {/* Global Quick Search (Command Palette Trigger) */}
        <div className="flex-1 max-w-md hidden sm:block">
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="w-full flex items-center justify-between px-3.5 py-2 text-sm text-charcoal-500 dark:text-charcoal-400 bg-white dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark rounded-pill hover:border-charcoal-400 dark:hover:border-charcoal-500 shadow-sm transition-all group"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-4 h-4 text-charcoal-400 group-hover:text-electric transition-colors" />
              <span className="truncate">Search Bengaluru (Whitefield, Koramangala...)</span>
            </span>
            <kbd className="hidden lg:inline-flex items-center gap-0.5 text-[11px] font-mono bg-offwhite dark:bg-charcoal-900 px-1.5 py-0.5 rounded border border-softgrey-border dark:border-softgrey-borderDark text-charcoal-500">
              <Command className="w-3 h-3" /> K
            </kbd>
          </button>
        </div>

        {/* Actions & Profile */}
        <div className="flex items-center gap-2">
          {/* Active session pill indicator */}
          {activeSession && (
            <Link
              href="/dashboard"
              className="hidden lg:flex items-center gap-2 px-3 py-1 bg-electric/10 border border-electric/30 text-electric rounded-pill text-xs font-semibold animate-pulse"
            >
              <span className="w-2 h-2 rounded-full bg-electric animate-ping" />
              Charging Active ({Math.floor(activeSession.elapsedSeconds / 60)}m)
            </Link>
          )}

          {/* Theme toggle */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className="p-2 text-charcoal-600 dark:text-charcoal-300 hover:text-charcoal dark:hover:text-white rounded-btn hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Driver Dashboard Link */}
          <Link
            href="/dashboard"
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-sm font-medium transition-colors relative",
              pathname === "/dashboard"
                ? "bg-charcoal text-white dark:bg-white dark:text-charcoal"
                : "text-charcoal-700 dark:text-charcoal-200 hover:bg-black/5 dark:hover:bg-white/5"
            )}
          >
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">My Sessions</span>
            {activeBookingsCount > 0 && !activeSession && (
              <span className="w-2 h-2 rounded-full bg-electric inline-block" />
            )}
          </Link>

          {/* Host Portal Link */}
          <Link
            href="/host/dashboard"
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-pill border border-softgrey-border dark:border-softgrey-borderDark text-charcoal-600 dark:text-charcoal-300 hover:border-charcoal-400 dark:hover:border-charcoal-500 transition-colors"
          >
            Host Portal
          </Link>

          {/* Admin link */}
          <Link
            href="/admin"
            aria-label="Admin moderation console"
            className="p-2 text-charcoal-500 hover:text-charcoal dark:hover:text-white rounded-btn hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            title="Admin Console"
          >
            <ShieldCheck className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
};
