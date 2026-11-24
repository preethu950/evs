import React from 'react';
import Link from 'next/link';
import { Zap, Shield, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-softgrey-border dark:border-softgrey-borderDark bg-offwhite dark:bg-charcoal-950 text-charcoal-600 dark:text-charcoal-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-charcoal text-white dark:bg-white dark:text-charcoal flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 fill-current text-electric" />
              </div>
              <span className="font-display font-bold tracking-tight text-lg text-charcoal dark:text-white">
                VoltShare
              </span>
            </div>
            <p className="text-sm max-w-sm text-charcoal-500 dark:text-charcoal-400 leading-relaxed">
              Peer-to-peer EV charging marketplace for Bengaluru. Private and semi-private
              chargers shared with verified drivers.
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-electric">
              <span className="w-2 h-2 rounded-full bg-electric inline-block" />
              Live across 7 Bengaluru mobility clusters
            </div>
          </div>

          {/* Localities */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal dark:text-white">
              Bengaluru Hubs
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/explore?area=Whitefield" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Whitefield & ITPL
                </Link>
              </li>
              <li>
                <Link href="/explore?area=Koramangala" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Koramangala 1st-8th Block
                </Link>
              </li>
              <li>
                <Link href="/explore?area=Indiranagar" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Indiranagar 100ft & CMH
                </Link>
              </li>
              <li>
                <Link href="/explore?area=HSR%20Layout" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  HSR Layout Sectors 1-7
                </Link>
              </li>
              <li>
                <Link href="/explore?area=Electronic%20City" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Electronic City Phase 1 & 2
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal dark:text-white">
              Platform
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/explore" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Explore Chargers
                </Link>
              </li>
              <li>
                <Link href="/host" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Become a Host
                </Link>
              </li>
              <li>
                <Link href="/host/dashboard" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Host Dashboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Driver Sessions
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Admin Verification Queue
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Safety */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal dark:text-white">
              Trust & Safety
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/how-it-works" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Host ID Verification
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#cancellation" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Fair Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#disputes" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  Dispute Resolution
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#otp" className="hover:text-charcoal dark:hover:text-white transition-colors">
                  OTP Session Security
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Demo Data Disclaimer (Required) */}
        <div className="pt-8 border-t border-softgrey-border dark:border-softgrey-borderDark flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-charcoal-400 dark:text-charcoal-500">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-charcoal-400" />
            <span>
              <strong>Demonstration Prototype:</strong> All charger locations, host profiles, pricing, and availability states are simulated mock data for demonstration purposes.
            </span>
          </div>
          <div>
            Built with Next.js, TypeScript & Tailwind CSS • Bengaluru, KA
          </div>
        </div>
      </div>
    </footer>
  );
};
