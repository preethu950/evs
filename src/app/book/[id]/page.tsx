'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  Zap,
  Calendar,
  Clock,
  ShieldCheck,
  AlertCircle,
  CreditCard,
  QrCode,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Info,
  Car,
  Phone,
  User,
  Copy,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import {
  computeDailySlots,
  isSlotOverlapping,
  calculatePricing,
} from '@/lib/availability';
import { Booking } from '@/lib/types';
import { cn, formatINR } from '@/lib/utils';

function BookingContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const chargerId = params.id as string;

  const { chargers, bookings, activeSession, addBooking } = useVoltStore();
  const charger = chargers.find((c) => c.id === chargerId);

  // Query parameter initializers
  const initialDate =
    searchParams.get('date') || new Date().toISOString().split('T')[0];
  const initialDuration = Number(searchParams.get('duration')) || 2;

  // Flow State
  const [date, setDate] = useState<string>(initialDate);
  const [durationHours, setDurationHours] = useState<number>(initialDuration);
  const [selectedSlot, setSelectedSlot] = useState<{
    startTime: string;
    endTime: string;
  } | null>(null);

  // Form Details
  const [driverName, setDriverName] = useState('Preetham Gowda');
  const [driverPhone, setDriverPhone] = useState('+91 98860 41203');
  const [vehicleModel, setVehicleModel] = useState('Tata Nexon EV Max');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card'>('UPI');
  const [upiId, setUpiId] = useState('preetham@oksbi');

  // Overlap verification error state
  const [overlapError, setOverlapError] = useState<string | null>(null);

  // Flow stage
  const [currentStep, setCurrentStep] = useState<'slot' | 'details' | 'payment' | 'confirmed'>('slot');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  if (!charger) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center">
        <h2 className="text-xl font-bold">Charger not found</h2>
        <Link href="/explore" className="text-electric text-sm underline mt-2 inline-block">
          Return to Explore
        </Link>
      </div>
    );
  }

  // Pure computed slots based on operating hours, confirmed bookings, and active sessions
  const computedSlots = useMemo(() => {
    return computeDailySlots(
      charger,
      date,
      durationHours,
      bookings,
      activeSession ? [activeSession] : []
    );
  }, [charger, date, durationHours, bookings, activeSession]);

  // Pricing calculation
  const pricing = useMemo(() => {
    return calculatePricing(charger.ratePerHour, durationHours);
  }, [charger.ratePerHour, durationHours]);

  // Slot Selection with Pure Double-Booking Overlap Check
  const handleSelectSlot = (slot: { startTime: string; endTime: string }) => {
    setOverlapError(null);

    // Pure double-booking overlap test function
    const overlapResult = isSlotOverlapping(
      {
        date,
        startTime: slot.startTime,
        endTime: slot.endTime,
      },
      bookings,
      charger.id
    );

    if (overlapResult.hasOverlap) {
      setOverlapError(
        `Slot conflict detected: ${slot.startTime}–${slot.endTime} on ${date} overlaps with confirmed reservation ${overlapResult.conflictingBooking?.bookingCode}. Please select a different slot.`
      );
      setSelectedSlot(null);
      return;
    }

    setSelectedSlot(slot);
  };

  // Complete Payment & Confirm Booking
  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    // Double-check overlap before finalizing
    const finalCheck = isSlotOverlapping(
      {
        date,
        startTime: selectedSlot.startTime,
        endTime: selectedSlot.endTime,
      },
      bookings,
      charger.id
    );

    if (finalCheck.hasOverlap) {
      setOverlapError('Double-booking rejected: this slot was just reserved.');
      setCurrentStep('slot');
      return;
    }

    // Generate random 6-digit OTP code (e.g. VS-4892)
    const codeDigits = Math.floor(1000 + Math.random() * 9000);
    const bookingCode = `VS-${codeDigits}`;

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      bookingCode,
      chargerId: charger.id,
      chargerTitle: charger.title,
      chargerArea: charger.area,
      chargerAddress: charger.address,
      hostName: charger.host.name,
      hostPhone: '+91 98450 19283',
      driverName,
      driverPhone,
      vehicleModel,
      connectorType: charger.connectorType,
      powerKw: charger.powerKw,
      slot: {
        date,
        startTime: selectedSlot.startTime,
        endTime: selectedSlot.endTime,
        durationHours,
      },
      baseAmount: pricing.baseRate,
      platformFee: pricing.platformFee,
      hostEarnings: pricing.hostEarnings,
      totalAmount: pricing.totalAmount,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      paymentMethod,
      otpVerifiedByHost: false,
    };

    addBooking(newBooking);
    setConfirmedBooking(newBooking);
    setCurrentStep('confirmed');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Step Indicators (if not confirmed) */}
      {currentStep !== 'confirmed' && (
        <div className="mb-8 flex items-center justify-between border-b border-softgrey-border dark:border-softgrey-borderDark pb-4">
          <div className="flex items-center gap-3">
            <Link
              href={`/chargers/${charger.id}`}
              className="p-1.5 rounded-btn hover:bg-offwhite-200 dark:hover:bg-charcoal-800 text-charcoal-500"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-xl sm:text-2xl text-charcoal dark:text-white">
                Reserve Charging Slot
              </h1>
              <p className="text-xs text-charcoal-500">
                {charger.title} • {charger.area}
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
            <span
              className={cn(
                "px-2.5 py-1 rounded-pill",
                currentStep === "slot"
                  ? "bg-charcoal text-white dark:bg-white dark:text-charcoal"
                  : "text-charcoal-400"
              )}
            >
              1. Slot
            </span>
            <span className="text-charcoal-300">→</span>
            <span
              className={cn(
                "px-2.5 py-1 rounded-pill",
                currentStep === "details"
                  ? "bg-charcoal text-white dark:bg-white dark:text-charcoal"
                  : "text-charcoal-400"
              )}
            >
              2. Vehicle
            </span>
            <span className="text-charcoal-300">→</span>
            <span
              className={cn(
                "px-2.5 py-1 rounded-pill",
                currentStep === "payment"
                  ? "bg-charcoal text-white dark:bg-white dark:text-charcoal"
                  : "text-charcoal-400"
              )}
            >
              3. Payment
            </span>
          </div>
        </div>
      )}

      {/* STEP 1: TIME SLOT & DATE PICKER */}
      {currentStep === 'slot' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            {/* Date & Duration Controls */}
            <div className="bg-white dark:bg-charcoal-900 p-5 rounded-card border border-softgrey-border dark:border-softgrey-borderDark space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setSelectedSlot(null);
                      setOverlapError(null);
                    }}
                    className="w-full px-3 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                    Duration: {durationHours} Hour{durationHours > 1 ? 's' : ''}
                  </label>
                  <div className="grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => {
                          setDurationHours(h);
                          setSelectedSlot(null);
                          setOverlapError(null);
                        }}
                        className={`py-2 text-xs font-semibold rounded-btn border transition-colors ${
                          durationHours === h
                            ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-transparent'
                            : 'bg-offwhite-100 dark:bg-charcoal-800 border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white'
                        }`}
                      >
                        {h}h
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Inline Conflict / Overlap Alert */}
            {overlapError && (
              <div className="p-4 rounded-card bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 flex items-start gap-3 text-xs text-red-800 dark:text-red-300">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <strong className="font-semibold block mb-0.5">Double-Booking Prevention</strong>
                  {overlapError}
                </div>
              </div>
            )}

            {/* Computed Time Slot Grid */}
            <div className="bg-white dark:bg-charcoal-900 p-5 rounded-card border border-softgrey-border dark:border-softgrey-borderDark space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-sm text-charcoal dark:text-white">
                    Available Charging Windows for {date}
                  </h3>
                  <p className="text-[11px] text-charcoal-400">
                    Operating hours: {charger.operatingHours.start} to {charger.operatingHours.end}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-electric" />
                    Available
                  </span>
                  <span className="flex items-center gap-1 text-charcoal-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-charcoal-300 dark:bg-charcoal-700" />
                    Reserved / Past
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {computedSlots.map((slot) => {
                  const isSelected =
                    selectedSlot?.startTime === slot.startTime &&
                    selectedSlot?.endTime === slot.endTime;

                  return (
                    <button
                      key={slot.startTime}
                      disabled={!slot.isAvailable}
                      onClick={() => handleSelectSlot(slot)}
                      className={cn(
                        "p-3 rounded-card border text-left transition-all relative flex flex-col justify-between h-20",
                        !slot.isAvailable
                          ? "bg-offwhite-200/60 dark:bg-charcoal-800/40 border-dashed border-softgrey-border dark:border-softgrey-borderDark cursor-not-allowed opacity-60"
                          : isSelected
                          ? "bg-charcoal text-white dark:bg-white dark:text-charcoal border-charcoal dark:border-white shadow-soft"
                          : "bg-white dark:bg-charcoal-900 border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold">
                          {slot.startTime} – {slot.endTime}
                        </span>
                        {slot.isAvailable && (
                          <span
                            className={cn(
                              "w-1.5 h-1.5 rounded-full",
                              isSelected ? "bg-electric" : "bg-electric"
                            )}
                          />
                        )}
                      </div>

                      <div className="text-[10px] mt-2">
                        {slot.isAvailable ? (
                          <span className={isSelected ? "text-offwhite-300 dark:text-charcoal-600 font-medium" : "text-electric font-semibold"}>
                            {isSelected ? "Selected" : "Available"}
                          </span>
                        ) : (
                          <span className="text-charcoal-400 truncate block">
                            {slot.conflictReason || "Unavailable"}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Animated Pricing Breakdown & Next CTA */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-charcoal-900 p-6 rounded-card border border-softgrey-border dark:border-softgrey-borderDark shadow-floating space-y-6 sticky top-24">
              <h3 className="font-display font-bold text-base text-charcoal dark:text-white pb-3 border-b border-softgrey-border dark:border-softgrey-borderDark">
                Booking Summary & Breakdown
              </h3>

              {/* Slot Indicator */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-charcoal-600 dark:text-charcoal-300">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-electric" />
                    Date:
                  </span>
                  <span className="font-semibold text-charcoal dark:text-white">{date}</span>
                </div>
                <div className="flex justify-between text-charcoal-600 dark:text-charcoal-300">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-electric" />
                    Slot Window:
                  </span>
                  <span className="font-semibold text-charcoal dark:text-white">
                    {selectedSlot ? `${selectedSlot.startTime} – ${selectedSlot.endTime}` : 'Select a slot'}
                  </span>
                </div>
                <div className="flex justify-between text-charcoal-600 dark:text-charcoal-300">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-electric" />
                    Connector / Speed:
                  </span>
                  <span className="font-semibold text-charcoal dark:text-white">
                    {charger.connectorType} ({charger.powerKw} kW)
                  </span>
                </div>
              </div>

              {/* Animated Live Pricing Breakdown (Clearly Illustrative) */}
              <div className="space-y-2.5 pt-4 border-t border-softgrey-border dark:border-softgrey-borderDark text-xs">
                <div className="flex justify-between text-charcoal-600 dark:text-charcoal-400">
                  <span>Base Charging Fee (₹{charger.ratePerHour} × {durationHours}h)</span>
                  <span className="font-mono font-medium text-charcoal dark:text-white">
                    ₹{pricing.baseRate}
                  </span>
                </div>
                <div className="flex justify-between text-charcoal-600 dark:text-charcoal-400">
                  <span>VoltShare Platform Fee (10%)</span>
                  <span className="font-mono font-medium text-charcoal dark:text-white">
                    ₹{pricing.platformFee}
                  </span>
                </div>
                <div className="flex justify-between text-charcoal-600 dark:text-charcoal-400">
                  <span>Host Receives (90% Payout)</span>
                  <span className="font-mono font-semibold text-electric">
                    ₹{pricing.hostEarnings}
                  </span>
                </div>

                <div className="flex justify-between items-baseline text-base font-bold text-charcoal dark:text-white pt-3 border-t border-softgrey-border dark:border-softgrey-borderDark">
                  <span>Total Amount</span>
                  <span className="text-xl font-mono text-charcoal dark:text-white">
                    ₹{pricing.totalAmount}
                  </span>
                </div>
                <p className="text-[10px] text-charcoal-400 italic">
                  *Illustrative breakdown: fixed agreed rate with no surge or unexpected tariffs.
                </p>
              </div>

              <button
                disabled={!selectedSlot}
                onClick={() => setCurrentStep('details')}
                className="w-full py-3.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal font-semibold text-sm hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-soft"
              >
                <span>Continue to Driver Details</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: DRIVER & VEHICLE DETAILS */}
      {currentStep === 'details' && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-charcoal-900 p-6 sm:p-8 rounded-card border border-softgrey-border dark:border-softgrey-borderDark shadow-floating space-y-6">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-xl text-charcoal dark:text-white">
              Driver & Vehicle Information
            </h2>
            <p className="text-xs text-charcoal-500">
              This information will be displayed on the host's check-in screen.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentStep('payment');
            }}
            className="space-y-4"
          >
            <div>
              <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                Driver Full Name
              </label>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark">
                <User className="w-4 h-4 text-charcoal-400" />
                <input
                  type="text"
                  required
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  className="w-full bg-transparent text-sm text-charcoal dark:text-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                Driver WhatsApp / Mobile Phone (for OTP)
              </label>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark">
                <Phone className="w-4 h-4 text-charcoal-400" />
                <input
                  type="tel"
                  required
                  value={driverPhone}
                  onChange={(e) => setDriverPhone(e.target.value)}
                  className="w-full bg-transparent text-sm text-charcoal dark:text-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                EV Vehicle Make & Model
              </label>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark">
                <Car className="w-4 h-4 text-charcoal-400" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Tata Nexon EV, MG ZS EV, Tiago EV, Hyundai Ioniq 5"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  className="w-full bg-transparent text-sm text-charcoal dark:text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-softgrey-border dark:border-softgrey-borderDark">
              <button
                type="button"
                onClick={() => setCurrentStep('slot')}
                className="px-4 py-2.5 rounded-pill text-xs font-semibold text-charcoal dark:text-white hover:bg-offwhite-200 dark:hover:bg-charcoal-800"
              >
                ← Back to Slots
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal font-semibold text-sm hover:opacity-95"
              >
                Proceed to Payment
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STEP 3: MOCK UPI & CARD PAYMENT */}
      {currentStep === 'payment' && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-charcoal-900 p-6 sm:p-8 rounded-card border border-softgrey-border dark:border-softgrey-borderDark shadow-floating space-y-6">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-xl text-charcoal dark:text-white">
              Confirm & Pay (Demo Simulation)
            </h2>
            <p className="text-xs text-charcoal-500">
              Total payable: <strong className="text-charcoal dark:text-white">₹{pricing.totalAmount}</strong> for {durationHours}h slot
            </p>
          </div>

          {/* Payment Method Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-offwhite-100 dark:bg-charcoal-800 rounded-btn">
            <button
              type="button"
              onClick={() => setPaymentMethod('UPI')}
              className={cn(
                "py-2 text-xs font-semibold rounded-btn transition-colors flex items-center justify-center gap-1.5",
                paymentMethod === "UPI"
                  ? "bg-white dark:bg-charcoal-900 text-charcoal dark:text-white shadow-xs"
                  : "text-charcoal-500"
              )}
            >
              <QrCode className="w-3.5 h-3.5" />
              Instant UPI (GPay / PhonePe)
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('Card')}
              className={cn(
                "py-2 text-xs font-semibold rounded-btn transition-colors flex items-center justify-center gap-1.5",
                paymentMethod === "Card"
                  ? "bg-white dark:bg-charcoal-900 text-charcoal dark:text-white shadow-xs"
                  : "text-charcoal-500"
              )}
            >
              <CreditCard className="w-3.5 h-3.5" />
              Credit / Debit Card
            </button>
          </div>

          {paymentMethod === 'UPI' ? (
            <div className="space-y-4 text-center py-2">
              <div className="w-36 h-36 mx-auto bg-offwhite-200 dark:bg-charcoal-800 rounded-card p-3 flex flex-col items-center justify-center border border-softgrey-border dark:border-softgrey-borderDark">
                <QrCode className="w-24 h-24 text-charcoal dark:text-white" />
                <span className="text-[10px] text-charcoal-400 mt-1">Scan via any UPI App</span>
              </div>
              <div className="max-w-xs mx-auto">
                <label className="text-[11px] font-semibold text-charcoal-400 block mb-1">
                  Or enter your VPA / UPI ID:
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full text-center px-3 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-charcoal-400 block mb-1">
                  Card Number (Simulated)
                </label>
                <input
                  type="text"
                  defaultValue="4242 •••• •••• 4242"
                  disabled
                  className="w-full px-3 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal-500 font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  defaultValue="12/28"
                  disabled
                  className="w-full px-3 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal-500 font-mono"
                />
                <input
                  type="password"
                  defaultValue="888"
                  disabled
                  className="w-full px-3 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal-500 font-mono"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-softgrey-border dark:border-softgrey-borderDark">
            <button
              type="button"
              onClick={() => setCurrentStep('details')}
              className="px-4 py-2.5 rounded-pill text-xs font-semibold text-charcoal dark:text-white hover:bg-offwhite-200 dark:hover:bg-charcoal-800"
            >
              ← Back to Details
            </button>
            <button
              type="button"
              onClick={handleCompleteBooking}
              className="px-6 py-2.5 rounded-pill bg-electric hover:bg-electric-hover text-white font-semibold text-sm transition-colors flex items-center gap-1.5 shadow-soft"
            >
              <span>Authorize ₹{pricing.totalAmount} & Confirm</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: CONFIRMATION SCREEN WITH OTP */}
      {currentStep === 'confirmed' && confirmedBooking && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-charcoal-900 p-8 rounded-card border border-softgrey-border dark:border-softgrey-borderDark shadow-floating space-y-8 animate-in fade-in zoom-in-95 duration-200">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-full bg-electric-subtle dark:bg-electric-subtleDark text-electric flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal dark:text-white">
              Slot Reserved Successfully!
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-500 dark:text-charcoal-400">
              Share this booking code with the host upon arrival — the host enters it in the Host Portal to confirm your identity and unlock the charger.
            </p>
          </div>

          {/* OTP Highlight Card */}
          <div className="p-6 rounded-card bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-center space-y-2">
            <span className="text-xs font-semibold text-charcoal-400 uppercase tracking-widest block">
              Your Booking Code / OTP
            </span>
            <div className="font-mono text-3xl sm:text-4xl font-extrabold tracking-wider text-charcoal dark:text-white">
              {confirmedBooking.bookingCode}
            </div>
            <span className="text-[11px] text-electric font-semibold block">
              Active for {confirmedBooking.slot.date} • {confirmedBooking.slot.startTime}–{confirmedBooking.slot.endTime}
            </span>
          </div>

          {/* Booking Summary */}
          <div className="space-y-3 text-xs border-t border-softgrey-border dark:border-softgrey-borderDark pt-4">
            <div className="flex justify-between">
              <span className="text-charcoal-400">Station</span>
              <span className="font-semibold text-charcoal dark:text-white">{confirmedBooking.chargerTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-400">Location Address</span>
              <span className="font-semibold text-charcoal dark:text-white text-right max-w-xs">{confirmedBooking.chargerAddress}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-400">Host Contact</span>
              <span className="font-semibold text-charcoal dark:text-white">{confirmedBooking.hostName} ({confirmedBooking.hostPhone})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-400">Driver</span>
              <span className="font-semibold text-charcoal dark:text-white">{confirmedBooking.driverName} • {confirmedBooking.vehicleModel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-400">Payment Status</span>
              <span className="font-semibold text-electric">₹{confirmedBooking.totalAmount} (Paid via {confirmedBooking.paymentMethod})</span>
            </div>
          </div>

          {/* Navigation Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <Link
              href="/dashboard"
              className="w-full py-3 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-center text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              Go to Driver Dashboard
            </Link>
            <Link
              href="/explore"
              className="w-full py-3 rounded-pill border border-softgrey-border dark:border-softgrey-borderDark text-center text-sm font-semibold hover:border-charcoal-400 transition-colors"
            >
              Explore More Chargers
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center min-h-[500px]">
          <div className="flex flex-col items-center gap-2 text-charcoal-400">
            <div className="w-6 h-6 border-2 border-electric border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-medium">Loading booking schedule...</span>
          </div>
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
