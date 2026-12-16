'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Zap,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Play,
  Square,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  KeyRound,
  Lock,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { Booking } from '@/lib/types';
import { formatINR } from '@/lib/utils';

export default function DriverDashboardPage() {
  const {
    bookings,
    activeSession,
    startSession,
    endSession,
    tickSession,
    cancelBooking,
    addDispute,
  } = useVoltStore();

  const [selectedReceipt, setSelectedReceipt] = useState<Booking | null>(null);
  const [disputeBooking, setDisputeBooking] = useState<Booking | null>(null);
  const [disputeCategory, setDisputeCategory] = useState<'Parking Blocked' | 'Power Tripped' | 'Charger Inaccessible' | 'Connector Incompatible' | 'Overstay'>('Parking Blocked');
  const [disputeDescription, setDisputeDescription] = useState('');
  const [disputeSuccessNotice, setDisputeSuccessNotice] = useState<string | null>(null);

  const handleFileDispute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!disputeBooking) return;

    addDispute({
      id: `disp-${Date.now()}`,
      bookingId: disputeBooking.id,
      chargerTitle: disputeBooking.chargerTitle,
      reportedBy: 'driver',
      category: disputeCategory,
      status: 'open',
      createdAt: new Date().toISOString(),
      description: disputeDescription || `${disputeCategory} reported by driver at ${disputeBooking.chargerTitle}.`,
    });

    setDisputeSuccessNotice(`Dispute ticket submitted for ${disputeBooking.chargerTitle}. The support team and admin have been notified.`);
    setDisputeBooking(null);
    setDisputeDescription('');
    setTimeout(() => setDisputeSuccessNotice(null), 5000);
  };

  // Live timer tick for active charging session
  useEffect(() => {
    if (!activeSession) return;
    const interval = setInterval(() => {
      tickSession();
    }, 1000);
    return () => clearInterval(interval);
  }, [activeSession, tickSession]);

  const upcomingBookings = bookings.filter(
    (b) => b.status === 'confirmed' || b.status === 'active'
  );
  const pastBookings = bookings.filter(
    (b) => b.status === 'completed' || b.status === 'cancelled'
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-softgrey-border dark:border-softgrey-borderDark pb-6">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal dark:text-white">
            Driver Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-500 mt-1">
            Manage your EV charging reservations, live sessions, and transaction receipts.
          </p>
        </div>

        <Link
          href="/explore"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-xs font-semibold hover:opacity-90 transition-opacity self-start sm:self-auto"
        >
          <span>Find Nearby Charger</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Dispute Notice Banner */}
      {disputeSuccessNotice && (
        <div className="p-4 rounded-card bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{disputeSuccessNotice}</span>
        </div>
      )}

      {/* Active Charging Session Card (If Any) */}
      {activeSession && (
        <div className="p-6 sm:p-8 rounded-card bg-charcoal text-white dark:bg-charcoal-900 border border-charcoal-800 dark:border-softgrey-borderDark shadow-floating space-y-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-electric">
              <span className="w-2.5 h-2.5 rounded-full bg-electric animate-ping" />
              <span>LIVE CHARGING SESSION ACTIVE</span>
            </div>
            <span className="text-xs text-charcoal-400 font-mono">
              Started: {new Date(activeSession.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div>
              <span className="text-xs text-charcoal-400 block mb-1">Station</span>
              <h3 className="font-display font-bold text-lg text-white truncate">
                {activeSession.chargerTitle}
              </h3>
              <p className="text-xs text-charcoal-400">Manual verification enabled</p>
            </div>

            <div>
              <span className="text-xs text-charcoal-400 block mb-1">Elapsed Duration</span>
              <div className="text-2xl font-mono font-bold text-white">
                {Math.floor(activeSession.elapsedSeconds / 60)}m {activeSession.elapsedSeconds % 60}s
              </div>
              <span className="text-[10px] text-charcoal-400">
                Max slot: {activeSession.durationMinutes} mins
              </span>
            </div>

            <div>
              <span className="text-xs text-charcoal-400 block mb-1">Simulated Energy Delivered</span>
              <div className="text-2xl font-mono font-bold text-electric">
                {activeSession.energyDeliveredKwh} kWh
              </div>
              <span className="text-[10px] text-charcoal-400">
                Rate: {activeSession.currentPowerKw} kW output
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  const endedBooking = bookings.find(
                    (b) => b.id === activeSession.bookingId
                  );
                  endSession();
                  if (endedBooking) {
                    setSelectedReceipt({ ...endedBooking, status: 'completed' });
                  }
                }}
                className="w-full py-2.5 rounded-pill bg-red-600 hover:bg-red-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Confirm End of Charging</span>
              </button>
              <span className="text-[10px] text-center text-charcoal-400">
                Honesty check: manual stop button
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Reservations */}
      <div className="space-y-4">
        <h2 className="font-display font-bold text-xl text-charcoal dark:text-white flex items-center gap-2">
          <span>Upcoming Reservations</span>
          <span className="text-xs px-2 py-0.5 rounded-pill bg-offwhite-200 dark:bg-charcoal-800 text-charcoal-600 font-mono">
            {upcomingBookings.length}
          </span>
        </h2>

        {upcomingBookings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingBookings.map((b) => (
              <div
                key={b.id}
                className="bg-white dark:bg-charcoal-900 rounded-card p-5 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider block mb-1 ${
                        b.status === 'active'
                          ? 'text-electric'
                          : b.otpVerifiedByHost
                          ? 'text-electric'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {b.status === 'active'
                        ? '● In Session'
                        : b.otpVerifiedByHost
                        ? '● Verified by Host'
                        : '● Awaiting Host OTP Check'}
                    </span>
                    <h3 className="font-display font-bold text-base text-charcoal dark:text-white">
                      {b.chargerTitle}
                    </h3>
                    <p className="text-xs text-charcoal-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-electric shrink-0" />
                      {b.chargerArea}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-charcoal-400 block">OTP Code</span>
                    <span className="font-mono text-base font-bold text-charcoal dark:text-white">
                      {b.bookingCode}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-softgrey-border dark:border-softgrey-borderDark text-charcoal-600 dark:text-charcoal-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-charcoal-400" />
                    <span>{b.slot.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-charcoal-400" />
                    <span>{b.slot.startTime} – {b.slot.endTime} ({b.slot.durationHours}h)</span>
                  </div>
                </div>

                {b.status === 'confirmed' && !b.otpVerifiedByHost && (
                  <div className="p-2.5 rounded-btn bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="text-amber-800 dark:text-amber-300 flex items-center gap-1.5 font-medium">
                      <KeyRound className="w-3.5 h-3.5 shrink-0" />
                      Share <strong className="font-mono">{b.bookingCode}</strong> with host on arrival — host enters OTP to start service
                    </span>
                    <Link
                      href="/host/dashboard"
                      className="font-semibold text-charcoal dark:text-white underline hover:text-electric"
                    >
                      Verify in Host Portal →
                    </Link>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                  <div>
                    <span className="text-charcoal-400">Host: </span>
                    <strong className="text-charcoal dark:text-white">{b.hostName}</strong>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setDisputeBooking(b)}
                      className="px-2.5 py-1 text-xs text-charcoal-500 hover:text-charcoal dark:hover:text-white"
                      title="Report an issue with this station"
                    >
                      Report Issue
                    </button>
                    {b.status === 'confirmed' && !activeSession && (
                      b.otpVerifiedByHost ? (
                        <button
                          onClick={() => startSession(b.id)}
                          className="px-3.5 py-1.5 rounded-pill bg-electric hover:bg-electric-hover text-white text-xs font-semibold transition-colors flex items-center gap-1"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Plug In & Start</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled
                          title="Host must verify your OTP in Host Portal before charging starts"
                          className="px-3.5 py-1.5 rounded-pill bg-offwhite-200 dark:bg-charcoal-800 text-charcoal-400 text-xs font-semibold flex items-center gap-1 cursor-not-allowed"
                        >
                          <Lock className="w-3 h-3" />
                          <span>Awaiting Host OTP</span>
                        </button>
                      )
                    )}
                    {b.status === 'confirmed' && (
                      <button
                        onClick={() => cancelBooking(b.id)}
                        className="px-3 py-1.5 rounded-pill text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-white dark:bg-charcoal-900 rounded-card border border-softgrey-border dark:border-softgrey-borderDark text-charcoal-400 text-xs">
            No upcoming reservations. Search Bengaluru chargers to book a slot.
          </div>
        )}
      </div>

      {/* Past Completed Bookings & Receipts */}
      <div className="space-y-4">
        <h2 className="font-display font-bold text-xl text-charcoal dark:text-white flex items-center gap-2">
          <span>Past Sessions & Tax Invoices</span>
          <span className="text-xs px-2 py-0.5 rounded-pill bg-offwhite-200 dark:bg-charcoal-800 text-charcoal-600 font-mono">
            {pastBookings.length}
          </span>
        </h2>

        <div className="bg-white dark:bg-charcoal-900 rounded-card border border-softgrey-border dark:border-softgrey-borderDark overflow-hidden shadow-soft">
          <div className="divide-y divide-softgrey-border dark:divide-softgrey-borderDark">
            {pastBookings.map((b) => (
              <div
                key={b.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-offwhite-100/50 dark:hover:bg-charcoal-800/40 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-charcoal dark:text-white">
                      {b.chargerTitle}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-pill ${
                        b.status === 'completed'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                          : 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300'
                      }`}
                    >
                      {b.status === 'completed' ? 'Completed' : 'Cancelled'}
                    </span>
                  </div>
                  <div className="text-xs text-charcoal-400">
                    {b.slot.date} • {b.slot.startTime}–{b.slot.endTime} • {b.chargerArea}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 text-xs">
                  <div className="text-right">
                    <span className="text-xs font-bold text-charcoal dark:text-white block">
                      ₹{b.totalAmount}
                    </span>
                    <span className="text-[10px] text-charcoal-400">Paid via {b.paymentMethod}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setDisputeBooking(b)}
                      className="px-2.5 py-1 text-xs text-charcoal-400 hover:text-charcoal dark:hover:text-white"
                      title="Report an issue with this session"
                    >
                      Report Issue
                    </button>
                    <button
                      onClick={() => setSelectedReceipt(b)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-offwhite-200 dark:bg-charcoal-800 text-charcoal dark:text-white hover:bg-charcoal hover:text-white dark:hover:bg-white dark:hover:text-charcoal transition-colors font-medium text-xs"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Receipt</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mock Digital Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-charcoal/60 dark:bg-black/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-charcoal-900 rounded-card p-6 sm:p-8 max-w-md w-full shadow-floating border border-softgrey-border dark:border-softgrey-borderDark space-y-6">
            <div className="flex items-center justify-between border-b border-softgrey-border dark:border-softgrey-borderDark pb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-charcoal text-white flex items-center justify-center">
                  <Zap className="w-4 h-4 text-electric fill-current" />
                </div>
                <span className="font-display font-bold text-base">VoltShare Invoice</span>
              </div>
              <span className="font-mono text-xs text-charcoal-400">#{selectedReceipt.id}</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-charcoal-400">Date & Slot:</span>
                <span className="font-semibold text-charcoal dark:text-white">
                  {selectedReceipt.slot.date} ({selectedReceipt.slot.startTime}–{selectedReceipt.slot.endTime})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-400">Charger Bay:</span>
                <span className="font-semibold text-charcoal dark:text-white text-right">
                  {selectedReceipt.chargerTitle}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-400">Host Name:</span>
                <span className="font-semibold text-charcoal dark:text-white">
                  {selectedReceipt.hostName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-400">Driver Vehicle:</span>
                <span className="font-semibold text-charcoal dark:text-white">
                  {selectedReceipt.vehicleModel}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-softgrey-border dark:border-softgrey-borderDark text-xs">
              <div className="flex justify-between">
                <span className="text-charcoal-400">Base Energy & Parking Fee</span>
                <span>₹{selectedReceipt.baseAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-400">Platform Facilitation Fee</span>
                <span>₹{selectedReceipt.platformFee}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-charcoal dark:text-white pt-2 border-t border-softgrey-border dark:border-softgrey-borderDark">
                <span>Total Paid (INR)</span>
                <span>₹{selectedReceipt.totalAmount}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSelectedReceipt(null)}
                className="w-full py-2.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-xs font-semibold"
              >
                Close Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dispute Filing Modal */}
      {disputeBooking && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-charcoal/60 dark:bg-black/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-charcoal-900 rounded-card p-6 sm:p-8 max-w-md w-full shadow-floating border border-softgrey-border dark:border-softgrey-borderDark space-y-5 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-softgrey-border dark:border-softgrey-borderDark pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <h3 className="font-display font-bold text-base text-charcoal dark:text-white">
                  Report Charging Issue
                </h3>
              </div>
              <button
                onClick={() => setDisputeBooking(null)}
                className="text-xs text-charcoal-400 hover:text-charcoal"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-charcoal-500">
              Station: <strong className="text-charcoal dark:text-white">{disputeBooking.chargerTitle}</strong> ({disputeBooking.bookingCode})
            </p>

            <form onSubmit={handleFileDispute} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                  Issue Category
                </label>
                <select
                  value={disputeCategory}
                  onChange={(e) => setDisputeCategory(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                >
                  <option value="Parking Blocked">Parking Bay Blocked by Non-EV</option>
                  <option value="Power Tripped">Power Tripped / Circuit Down</option>
                  <option value="Charger Inaccessible">Gate / Keypad Inaccessible</option>
                  <option value="Connector Incompatible">Connector Fault / Gun Incompatible</option>
                  <option value="Overstay">Overstay / Space Dispute</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                  Describe what happened
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Arrived at slot but an ICE car was blocking the bay..."
                  value={disputeDescription}
                  onChange={(e) => setDisputeDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-softgrey-border dark:border-softgrey-borderDark">
                <button
                  type="button"
                  onClick={() => setDisputeBooking(null)}
                  className="px-4 py-2 rounded-pill text-xs font-semibold text-charcoal dark:text-white hover:bg-offwhite-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-xs font-semibold hover:opacity-90"
                >
                  Submit Dispute Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
