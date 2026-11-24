'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  KeyRound,
  FileCheck2,
  AlertTriangle,
  RotateCcw,
  Zap,
  CheckCircle2,
  Lock,
  ArrowRight,
} from 'lucide-react';

export default function HowItWorksAndTrustPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-offwhite-200 dark:bg-charcoal-800 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-electric" />
          <span>Trust, Safety & Governance</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-charcoal dark:text-white leading-tight">
          How VoltShare protects hosts and drivers.
        </h1>
        <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
          Peer-to-peer charging built on mutual verification, electrical compliance checks, and clear dispute guidelines.
        </p>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pillar 1 */}
        <div className="p-6 sm:p-8 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-4">
          <div className="w-10 h-10 rounded-full bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white flex items-center justify-center">
            <FileCheck2 className="w-5 h-5 text-electric" />
          </div>
          <h2 className="font-display font-bold text-xl text-charcoal dark:text-white">
            1. Identity Verification
          </h2>
          <p className="text-sm text-charcoal-600 dark:text-charcoal-400 leading-relaxed">
            Every host and driver is verified before their first transaction. Drivers confirm phone numbers and vehicle registration details. Hosts submit property proof and government identification.
          </p>
          <ul className="space-y-1.5 text-xs text-charcoal-500 pt-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
              <span>Government ID verification matching legal records</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
              <span>Registered EV number plate validation</span>
            </li>
          </ul>
        </div>

        {/* Pillar 2 */}
        <div className="p-6 sm:p-8 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-4">
          <div className="w-10 h-10 rounded-full bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white flex items-center justify-center">
            <Zap className="w-5 h-5 text-electric" />
          </div>
          <h2 className="font-display font-bold text-xl text-charcoal dark:text-white">
            2. Charger Safety Standards
          </h2>
          <p className="text-sm text-charcoal-600 dark:text-charcoal-400 leading-relaxed">
            Electrical safety is paramount. Every private Wallbox or 16A point listed on VoltShare must pass baseline safety verifications before being displayed on the public map.
          </p>
          <ul className="space-y-1.5 text-xs text-charcoal-500 pt-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
              <span>Earthing resistance verified below 5 Ohms</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
              <span>Dedicated MCB & surge protection circuit required</span>
            </li>
          </ul>
        </div>

        {/* Pillar 3 */}
        <div id="otp" className="p-6 sm:p-8 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-4">
          <div className="w-10 h-10 rounded-full bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white flex items-center justify-center">
            <KeyRound className="w-5 h-5 text-electric" />
          </div>
          <h2 className="font-display font-bold text-xl text-charcoal dark:text-white">
            3. OTP Booking Code Security
          </h2>
          <p className="text-sm text-charcoal-600 dark:text-charcoal-400 leading-relaxed">
            Every booking produces a unique 6-digit confirmation code (e.g. VS-8492). The driver shares this with the host or security guard at the apartment gate, ensuring no unauthorized vehicles access private premises.
          </p>
          <ul className="space-y-1.5 text-xs text-charcoal-500 pt-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
              <span>Time-bounded pass valid only for selected slot window</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
              <span>MyGate / Society security integration ready</span>
            </li>
          </ul>
        </div>

        {/* Pillar 4 */}
        <div id="cancellation" className="p-6 sm:p-8 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-4">
          <div className="w-10 h-10 rounded-full bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white flex items-center justify-center">
            <RotateCcw className="w-5 h-5 text-electric" />
          </div>
          <h2 className="font-display font-bold text-xl text-charcoal dark:text-white">
            4. Fair Cancellation Policy
          </h2>
          <p className="text-sm text-charcoal-600 dark:text-charcoal-400 leading-relaxed">
            Transparent rules to protect driver plans while respecting host reserved slots.
          </p>
          <ul className="space-y-1.5 text-xs text-charcoal-500 pt-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
              <span>Cancel &gt; 2 hours prior: 100% full refund</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
              <span>Cancel &lt; 2 hours prior: 50% refund (host compensation)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
              <span>Host cancellation: 100% refund + ₹100 platform credit</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Dispute Resolution Policy */}
      <section id="disputes" className="bg-white dark:bg-charcoal-900 rounded-card p-6 sm:p-10 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-6">
        <div className="space-y-1">
          <h2 className="font-display font-bold text-2xl text-charcoal dark:text-white">
            Dispute Resolution & Guarantee
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-500">
            What happens if a bay is inaccessible or electricity trips?
          </p>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
          <p>
            If you arrive at a booked charger and the parking bay is blocked by a non-EV, or if the electrical power trips and cannot be restored within 15 minutes:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark space-y-1">
              <strong className="text-charcoal dark:text-white block font-semibold">1. Instant Report</strong>
              <p className="text-xs text-charcoal-500">
                Tap "Report Issue" in your session screen within 30 minutes of arrival.
              </p>
            </div>
            <div className="p-4 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark space-y-1">
              <strong className="text-charcoal dark:text-white block font-semibold">2. Auto Relocation</strong>
              <p className="text-xs text-charcoal-500">
                VoltShare immediately offers alternative chargers in the same locality.
              </p>
            </div>
            <div className="p-4 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark space-y-1">
              <strong className="text-charcoal dark:text-white block font-semibold">3. 100% Refund</strong>
              <p className="text-xs text-charcoal-500">
                If no alternate bay works, your payment is refunded in full to your source payment method.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Honest MVP Clarification */}
      <section className="p-6 rounded-card bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark space-y-2 text-xs text-charcoal-600 dark:text-charcoal-400">
        <strong className="text-charcoal dark:text-white font-semibold block text-sm">
          VoltShare Transparency Notice
        </strong>
        <p>
          VoltShare operates on an agreed hourly slot rate with manual start and end confirmation between host and driver. We do not claim proprietary automatic telemetry activation or uncalibrated meter readings. This keeps the platform transparent, reliable, and accessible with standard hardware.
        </p>
      </section>
    </div>
  );
}
