'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Zap,
  TrendingUp,
  Calendar,
  Clock,
  Coins,
  CheckCircle2,
  Users,
  Settings,
  Star,
  ShieldCheck,
  PlusCircle,
  ToggleLeft,
  ToggleRight,
  ArrowUpRight,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';

const MONTHLY_EARNINGS = [
  { month: 'Jun', amount: 14200, sessions: 22 },
  { month: 'Jul', amount: 16800, sessions: 26 },
  { month: 'Aug', amount: 19400, sessions: 31 },
  { month: 'Sep', amount: 18200, sessions: 29 },
  { month: 'Oct', amount: 22500, sessions: 35 },
  { month: 'Nov', amount: 24840, sessions: 38 },
];

const PAYOUTS_HISTORY = [
  { id: 'po-109', date: '15 Nov 2026', amount: 8400, account: 'HDFC Bank •••• 4912', status: 'Transferred' },
  { id: 'po-108', date: '01 Nov 2026', amount: 9200, account: 'HDFC Bank •••• 4912', status: 'Transferred' },
  { id: 'po-107', date: '15 Oct 2026', amount: 7600, account: 'HDFC Bank •••• 4912', status: 'Transferred' },
  { id: 'po-106', date: '01 Oct 2026', amount: 8100, account: 'HDFC Bank •••• 4912', status: 'Transferred' },
];

export default function HostDashboardPage() {
  const { chargers, bookings } = useVoltStore();
  const [isActiveListing, setIsActiveListing] = useState(true);
  const [operatingStart, setOperatingStart] = useState('07:00');
  const [operatingEnd, setOperatingEnd] = useState('22:00');

  // Days active
  const [activeDays, setActiveDays] = useState<string[]>([
    'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'
  ]);

  const toggleDay = (day: string) => {
    setActiveDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const maxRevenue = Math.max(...MONTHLY_EARNINGS.map((m) => m.amount));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-softgrey-border dark:border-softgrey-borderDark pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal dark:text-white">
              Host Operations Portal
            </h1>
            <span className="px-2.5 py-0.5 rounded-pill bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
              Superhost Verified
            </span>
          </div>
          <p className="text-xs sm:text-sm text-charcoal-500 mt-1">
            Overview of your Wallbox uptime, guest charging requests, and net payouts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/host"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>List Another Charger</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-1">
          <span className="text-xs text-charcoal-400 font-medium">This Month Net</span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-charcoal dark:text-white">
            ₹24,840
          </div>
          <span className="text-[11px] text-electric font-semibold flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> +14% vs last month
          </span>
        </div>

        <div className="p-5 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-1">
          <span className="text-xs text-charcoal-400 font-medium">Total Lifetime Payouts</span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-charcoal dark:text-white">
            ₹1,15,740
          </div>
          <span className="text-[11px] text-charcoal-400">Direct to HDFC Bank</span>
        </div>

        <div className="p-5 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-1">
          <span className="text-xs text-charcoal-400 font-medium">Completed Sessions</span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-charcoal dark:text-white">
            181
          </div>
          <span className="text-[11px] text-charcoal-400">Zero host cancellations</span>
        </div>

        <div className="p-5 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-1">
          <span className="text-xs text-charcoal-400 font-medium">Host Rating</span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-charcoal dark:text-white flex items-center gap-1.5">
            <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
            4.96
          </div>
          <span className="text-[11px] text-charcoal-400">52 verified driver reviews</span>
        </div>
      </div>

      {/* Earnings Trend & Uptime Settings Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Earnings Chart (Past 6 Months) */}
        <div className="lg:col-span-7 bg-white dark:bg-charcoal-900 p-6 rounded-card border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal dark:text-white">
                Monthly Net Revenue Trend (INR)
              </h3>
              <p className="text-xs text-charcoal-400">
                Direct bank transfers after VoltShare 10% platform facilitation fee
              </p>
            </div>
            <span className="text-xs font-mono font-semibold text-electric">6-Month Growth</span>
          </div>

          {/* Bar Chart Visualization */}
          <div className="pt-6 pb-2">
            <div className="h-48 flex items-end justify-between gap-3 sm:gap-6 border-b border-softgrey-border dark:border-softgrey-borderDark pb-2">
              {MONTHLY_EARNINGS.map((item) => {
                const heightPercent = Math.round((item.amount / maxRevenue) * 100);
                return (
                  <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-[10px] font-mono text-charcoal-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      ₹{(item.amount / 1000).toFixed(1)}k
                    </span>
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className="w-full bg-charcoal dark:bg-white group-hover:bg-electric rounded-t-btn transition-colors relative"
                    />
                    <span className="text-xs font-medium text-charcoal-500 mt-1">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Availability Calendar & Operating Hours Editor */}
        <div className="lg:col-span-5 bg-white dark:bg-charcoal-900 p-6 rounded-card border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-softgrey-border dark:border-softgrey-borderDark">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal dark:text-white">
                Availability & Operating Schedule
              </h3>
              <p className="text-xs text-charcoal-400">Configure when drivers can book your portico</p>
            </div>
            <button
              onClick={() => setIsActiveListing(!isActiveListing)}
              className="text-xs font-semibold flex items-center gap-1.5"
            >
              {isActiveListing ? (
                <span className="text-electric flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-electric inline-block" /> Active
                </span>
              ) : (
                <span className="text-charcoal-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-charcoal-400 inline-block" /> Paused
                </span>
              )}
            </button>
          </div>

          {/* Active Days */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-charcoal dark:text-white block">
              Active Booking Days
            </label>
            <div className="flex flex-wrap gap-1.5">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => {
                const isActive = activeDays.includes(d);
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => toggleDay(d)}
                    className={`px-3 py-1 text-xs font-medium rounded-pill border transition-colors ${
                      isActive
                        ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-transparent font-semibold'
                        : 'bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-400 border-softgrey-border dark:border-softgrey-borderDark'
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Window */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                Start Time
              </label>
              <input
                type="time"
                value={operatingStart}
                onChange={(e) => setOperatingStart(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                End Time
              </label>
              <input
                type="time"
                value={operatingEnd}
                onChange={(e) => setOperatingEnd(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white"
              />
            </div>
          </div>

          <div className="pt-2 text-[11px] text-charcoal-400">
            *Updating your operating hours dynamically recalculates available slots for upcoming dates.
          </div>
        </div>
      </div>

      {/* Payouts History Table */}
      <div className="space-y-4">
        <h3 className="font-display font-bold text-xl text-charcoal dark:text-white">
          Disbursement & Bank Payouts
        </h3>

        <div className="bg-white dark:bg-charcoal-900 rounded-card border border-softgrey-border dark:border-softgrey-borderDark overflow-hidden shadow-soft">
          <table className="w-full text-left text-xs">
            <thead className="bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-500 uppercase tracking-wider font-semibold border-b border-softgrey-border dark:border-softgrey-borderDark">
              <tr>
                <th className="p-4">Reference</th>
                <th className="p-4">Disbursement Date</th>
                <th className="p-4">Destination Account</th>
                <th className="p-4">Net Amount</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-softgrey-border dark:divide-softgrey-borderDark">
              {PAYOUTS_HISTORY.map((p) => (
                <tr key={p.id} className="hover:bg-offwhite-100/50 dark:hover:bg-charcoal-800/40">
                  <td className="p-4 font-mono font-medium text-charcoal dark:text-white">{p.id}</td>
                  <td className="p-4 text-charcoal-600 dark:text-charcoal-300">{p.date}</td>
                  <td className="p-4 text-charcoal-600 dark:text-charcoal-300">{p.account}</td>
                  <td className="p-4 font-bold font-mono text-charcoal dark:text-white">₹{p.amount.toLocaleString('en-IN')}</td>
                  <td className="p-4 text-right">
                    <span className="px-2.5 py-1 rounded-pill bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold text-[10px]">
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
