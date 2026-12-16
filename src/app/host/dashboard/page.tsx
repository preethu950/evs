'use client';

import React, { useEffect, useState } from 'react';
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
  KeyRound,
  Lock,
  XCircle,
  Car,
  Play,
  Phone,
  Square,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { Booking } from '@/lib/types';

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
  const { bookings, activeSession, verifyGateOtp, startSession, endSession, tickSession } = useVoltStore();
  const [isActiveListing, setIsActiveListing] = useState(true);
  const [operatingStart, setOperatingStart] = useState('07:00');
  const [operatingEnd, setOperatingEnd] = useState('22:00');
  const [cardOtps, setCardOtps] = useState<Record<string, string>>({});
  const [otpResult, setOtpResult] = useState<{
    ok: boolean;
    message: string;
    booking?: Booking;
  } | null>(null);

  useEffect(() => {
    if (!activeSession) return;
    const interval = setInterval(() => {
      tickSession();
    }, 1000);
    return () => clearInterval(interval);
  }, [activeSession, tickSession]);

  const incomingBookings = bookings.filter(
    (b) => b.status === 'confirmed' || b.status === 'active'
  );

  const handleVerifyForBooking = (e: React.FormEvent, bookingId: string) => {
    e.preventDefault();
    const entered = cardOtps[bookingId] || '';
    const res = verifyGateOtp(entered, bookingId, true);
    setOtpResult(res);
    if (res.ok) {
      setCardOtps((prev) => ({ ...prev, [bookingId]: '' }));
    }
  };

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

      {/* Driver Arrival & Gate OTP Verification */}
      <div className="bg-white dark:bg-charcoal-900 rounded-card border border-softgrey-border dark:border-softgrey-borderDark shadow-soft p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-softgrey-border dark:border-softgrey-borderDark pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-electric" />
              <h2 className="font-display font-bold text-lg sm:text-xl text-charcoal dark:text-white">
                Booked EV Drivers & Gate OTP Start
              </h2>
            </div>
            <p className="text-xs text-charcoal-500 dark:text-charcoal-400">
              View prepaid driver bookings, call on arrival, and enter the driver&apos;s 6-digit OTP to confirm identity and start charging immediately.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="text-xs font-semibold text-electric hover:underline shrink-0"
          >
            Open Driver Dashboard →
          </Link>
        </div>

        {/* Live Charging Session Banner on Host Side */}
        {activeSession && (
          <div className="p-5 rounded-card bg-charcoal text-white dark:bg-charcoal-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-electric">
                <span className="w-2 h-2 rounded-full bg-electric animate-ping" />
                <span>CHARGING SERVICE IN PROGRESS</span>
              </div>
              <p className="text-sm font-bold">{activeSession.chargerTitle}</p>
              <p className="text-xs text-charcoal-300 font-mono">
                Elapsed: {Math.floor(activeSession.elapsedSeconds / 60)}m {activeSession.elapsedSeconds % 60}s • {activeSession.energyDeliveredKwh} kWh ({activeSession.currentPowerKw} kW)
              </p>
            </div>
            <button
              type="button"
              onClick={endSession}
              className="px-4 py-2 rounded-pill bg-red-600 hover:bg-red-700 text-white text-xs font-semibold flex items-center gap-1.5 self-start md:self-auto"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>End Charging & Issue Receipt</span>
            </button>
          </div>
        )}

        {otpResult && (
          <div
            className={`p-4 rounded-card border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
              otpResult.ok
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-300'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {otpResult.ok ? (
                <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              )}
              <div className="space-y-0.5">
                <p className="font-semibold">{otpResult.message}</p>
                {otpResult.ok && otpResult.booking && (
                  <p className="text-[11px] opacity-80">
                    Booking {otpResult.booking.bookingCode} • Prepaid ₹{otpResult.booking.totalAmount} ({otpResult.booking.paymentMethod}) • Host net: ₹{otpResult.booking.hostEarnings}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Incoming Driver Queue */}
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-400 block">
            Booked EV Drivers ({incomingBookings.length})
          </span>

          {incomingBookings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {incomingBookings.map((b) => (
                <div
                  key={b.id}
                  className="p-5 rounded-card bg-offwhite-100 dark:bg-charcoal-800/60 border border-softgrey-border dark:border-softgrey-borderDark flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold text-sm text-charcoal dark:text-white">
                          {b.driverName}
                        </span>
                        {b.status === 'active' ? (
                          <span className="px-2 py-0.5 rounded-pill bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-semibold">
                            Service Active
                          </span>
                        ) : b.otpVerifiedByHost ? (
                          <span className="px-2 py-0.5 rounded-pill bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-semibold">
                            OTP Verified
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-pill bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-semibold">
                            Awaiting Arrival OTP
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-pill bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark text-[10px] font-semibold text-charcoal-600 dark:text-charcoal-300">
                          Prepaid ₹{b.totalAmount}
                        </span>
                      </div>

                      <p className="text-xs text-charcoal-500 flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5 text-charcoal-400" />
                        <span>{b.vehicleModel}</span>
                      </p>
                      <p className="text-[11px] text-charcoal-500">
                        {b.chargerTitle} • {b.slot.date} ({b.slot.startTime}–{b.slot.endTime})
                      </p>
                    </div>

                    <div className="text-right shrink-0 space-y-1">
                      <a
                        href={`tel:${b.driverPhone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-pill bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark text-[11px] font-semibold text-charcoal dark:text-white hover:border-charcoal-400 transition-colors"
                      >
                        <Phone className="w-3 h-3 text-electric" />
                        <span>Call Driver</span>
                      </a>
                      <div className="text-[10px] text-charcoal-400 font-mono">
                        {b.driverPhone}
                      </div>
                    </div>
                  </div>

                  {/* Rapido-style per-booking OTP input */}
                  {b.status === 'confirmed' && !b.otpVerifiedByHost ? (
                    <form
                      onSubmit={(e) => handleVerifyForBooking(e, b.id)}
                      className="flex items-center gap-2 pt-3 border-t border-softgrey-border/70 dark:border-softgrey-borderDark/70"
                    >
                      <div className="relative flex-1">
                        <Lock className="w-3.5 h-3.5 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={cardOtps[b.id] || ''}
                          onChange={(e) =>
                            setCardOtps((prev) => ({
                              ...prev,
                              [b.id]: e.target.value.toUpperCase(),
                            }))
                          }
                          placeholder="Ask driver for OTP (e.g. 5093)"
                          aria-label={`Enter OTP for ${b.driverName}`}
                          className="w-full pl-8 pr-3 py-2 rounded-btn bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark text-xs font-mono font-bold tracking-wider text-charcoal dark:text-white placeholder:font-sans placeholder:font-normal placeholder:tracking-normal focus:outline-none focus:border-charcoal dark:focus:border-white"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-3.5 py-2 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-[11px] font-semibold hover:opacity-90 transition-opacity shrink-0"
                      >
                        Verify & Start Service
                      </button>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-softgrey-border/70 dark:border-softgrey-borderDark/70 text-xs">
                      <span className="font-mono font-semibold text-electric text-[11px]">
                        OTP {b.bookingCode} Verified ✓ • Your payout: ₹{b.hostEarnings}
                      </span>
                      {b.status === 'confirmed' && !activeSession && (
                        <button
                          type="button"
                          onClick={() => startSession(b.id)}
                          className="px-3 py-1.5 rounded-pill bg-electric hover:bg-electric-hover text-white text-[11px] font-semibold flex items-center gap-1"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Start Service</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center rounded-card bg-offwhite-100 dark:bg-charcoal-800/40 text-xs text-charcoal-400">
              No pending driver arrivals right now.
            </div>
          )}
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
