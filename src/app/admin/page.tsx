'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Eye,
  FileCheck2,
  Check,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';

export default function AdminDashboardPage() {
  const {
    chargers,
    bookings,
    disputes,
    verifyChargerAdmin,
    resolveDispute,
  } = useVoltStore();

  const [activeTab, setActiveTab] = useState<'verifications' | 'bookings' | 'disputes'>('verifications');
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const pendingChargers = chargers.filter((c) => !c.verifiedCharger);
  const verifiedChargers = chargers.filter((c) => c.verifiedCharger);

  const handleApprove = (id: string, title: string) => {
    verifyChargerAdmin(id, true);
    setActionNotice(`Approved "${title}"! It is now publicly verified on the live map.`);
    setTimeout(() => setActionNotice(null), 3000);
  };

  const handleReject = (id: string, title: string) => {
    verifyChargerAdmin(id, false);
    setActionNotice(`Rejected "${title}" verification.`);
    setTimeout(() => setActionNotice(null), 3000);
  };

  const handleResolveTicket = (disputeId: string) => {
    resolveDispute(disputeId, 'Refund of ₹200 processed to driver wallet. Host notified.');
    setActionNotice(`Dispute #${disputeId} marked resolved.`);
    setTimeout(() => setActionNotice(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-softgrey-border dark:border-softgrey-borderDark pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal dark:text-white">
              Platform Admin & Moderation
            </h1>
            <span className="px-2.5 py-0.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-[11px] font-mono font-semibold">
              SUPERADMIN
            </span>
          </div>
          <p className="text-xs sm:text-sm text-charcoal-500 mt-1">
            Review host charger submissions, inspect active reservations, and resolve member disputes.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 p-1 bg-offwhite-200 dark:bg-charcoal-800 rounded-pill self-start sm:self-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('verifications')}
            className={`px-3 py-1.5 rounded-pill transition-all ${
              activeTab === 'verifications'
                ? 'bg-white dark:bg-charcoal-900 text-charcoal dark:text-white shadow-xs'
                : 'text-charcoal-500 hover:text-charcoal'
            }`}
          >
            Verification Queue ({pendingChargers.length})
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-3 py-1.5 rounded-pill transition-all ${
              activeTab === 'bookings'
                ? 'bg-white dark:bg-charcoal-900 text-charcoal dark:text-white shadow-xs'
                : 'text-charcoal-500 hover:text-charcoal'
            }`}
          >
            Live Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('disputes')}
            className={`px-3 py-1.5 rounded-pill transition-all ${
              activeTab === 'disputes'
                ? 'bg-white dark:bg-charcoal-900 text-charcoal dark:text-white shadow-xs'
                : 'text-charcoal-500 hover:text-charcoal'
            }`}
          >
            Disputes ({disputes.filter((d) => d.status === 'open').length})
          </button>
        </div>
      </div>

      {/* Action Notification Toast */}
      {actionNotice && (
        <div className="p-3.5 rounded-card bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* TAB 1: VERIFICATION QUEUE */}
      {activeTab === 'verifications' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-charcoal dark:text-white">
              Pending Charger Verifications
            </h2>
            <span className="text-xs text-charcoal-400">
              {pendingChargers.length} awaiting inspection
            </span>
          </div>

          {pendingChargers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingChargers.map((c) => (
                <div
                  key={c.id}
                  className="bg-white dark:bg-charcoal-900 rounded-card p-5 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-600 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded-pill">
                        Awaiting Verification
                      </span>
                      <h3 className="font-display font-bold text-base text-charcoal dark:text-white mt-1">
                        {c.title}
                      </h3>
                      <p className="text-xs text-charcoal-500">
                        {c.area} • {c.locationType}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-sm text-charcoal dark:text-white">
                        ₹{c.ratePerHour}/hr
                      </span>
                      <span className="text-[10px] text-charcoal-400 block">
                        {c.powerKw} kW {c.connectorType}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 text-xs text-charcoal-600 dark:text-charcoal-400 space-y-1">
                    <div className="font-semibold text-charcoal dark:text-white">
                      Host: {c.host.name}
                    </div>
                    <p className="line-clamp-2">
                      Access: {c.accessInstructions}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <Link
                      href={`/chargers/${c.id}`}
                      className="text-xs font-semibold text-charcoal-600 dark:text-charcoal-300 hover:underline flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleReject(c.id, c.title)}
                        className="px-3 py-1.5 rounded-pill text-xs font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleApprove(c.id, c.title)}
                        className="px-4 py-1.5 rounded-pill bg-electric hover:bg-electric-hover text-white text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve & Verify</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center bg-white dark:bg-charcoal-900 rounded-card border border-softgrey-border dark:border-softgrey-borderDark text-xs text-charcoal-400">
              Zero pending verifications. All host chargers in Bengaluru have been reviewed.
            </div>
          )}
        </div>
      )}

      {/* TAB 2: LIVE BOOKINGS TABLE */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-charcoal dark:text-white">
              All Platform Bookings
            </h2>
            <span className="text-xs text-charcoal-400">
              Total platform volume: {bookings.length} reservations
            </span>
          </div>

          <div className="bg-white dark:bg-charcoal-900 rounded-card border border-softgrey-border dark:border-softgrey-borderDark overflow-hidden shadow-soft">
            <table className="w-full text-left text-xs">
              <thead className="bg-offwhite-100 dark:bg-charcoal-800 text-charcoal-500 uppercase tracking-wider font-semibold border-b border-softgrey-border dark:border-softgrey-borderDark">
                <tr>
                  <th className="p-3.5">OTP Code</th>
                  <th className="p-3.5">Charger & Hub</th>
                  <th className="p-3.5">Driver & Vehicle</th>
                  <th className="p-3.5">Date & Slot</th>
                  <th className="p-3.5">Amount</th>
                  <th className="p-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-softgrey-border dark:divide-softgrey-borderDark">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-offwhite-100/50 dark:hover:bg-charcoal-800/40">
                    <td className="p-3.5 font-mono font-bold text-charcoal dark:text-white">
                      {b.bookingCode}
                    </td>
                    <td className="p-3.5">
                      <div className="font-semibold text-charcoal dark:text-white">{b.chargerTitle}</div>
                      <div className="text-[10px] text-charcoal-400">{b.chargerArea}</div>
                    </td>
                    <td className="p-3.5">
                      <div className="text-charcoal dark:text-white">{b.driverName}</div>
                      <div className="text-[10px] text-charcoal-400">{b.vehicleModel}</div>
                    </td>
                    <td className="p-3.5 text-charcoal-600 dark:text-charcoal-300">
                      <div>{b.slot.date}</div>
                      <div className="text-[10px] text-charcoal-400 font-mono">
                        {b.slot.startTime}–{b.slot.endTime} ({b.slot.durationHours}h)
                      </div>
                    </td>
                    <td className="p-3.5 font-mono font-bold text-charcoal dark:text-white">
                      ₹{b.totalAmount}
                    </td>
                    <td className="p-3.5 text-right">
                      <span
                        className={`px-2 py-0.5 rounded-pill text-[10px] font-semibold ${
                          b.status === 'confirmed'
                            ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                            : b.status === 'active'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 animate-pulse'
                            : b.status === 'completed'
                            ? 'bg-charcoal-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300'
                            : 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: DISPUTES QUEUE */}
      {activeTab === 'disputes' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-charcoal dark:text-white">
              Dispute Resolution Queue
            </h2>
            <span className="text-xs text-charcoal-400">
              {disputes.length} total tickets
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {disputes.map((d) => (
              <div
                key={d.id}
                className="bg-white dark:bg-charcoal-900 rounded-card p-5 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-charcoal-400">Ticket #{d.id}</span>
                  <span
                    className={`px-2 py-0.5 rounded-pill text-[10px] font-semibold ${
                      d.status === 'open'
                        ? 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300'
                        : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                    }`}
                  >
                    {d.status === 'open' ? 'Investigation Open' : 'Resolved'}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-sm text-charcoal dark:text-white">
                    {d.category}: {d.chargerTitle}
                  </h3>
                  <p className="text-xs text-charcoal-500 mt-1">
                    "{d.description}"
                  </p>
                </div>

                {d.resolution && (
                  <div className="p-2.5 rounded-btn bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-800 dark:text-emerald-300">
                    <strong>Resolution: </strong> {d.resolution}
                  </div>
                )}

                {d.status === 'open' && (
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => handleResolveTicket(d.id)}
                      className="px-4 py-1.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-xs font-semibold hover:opacity-95"
                    >
                      Resolve & Issue Refund
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
