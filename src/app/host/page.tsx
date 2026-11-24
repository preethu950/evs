'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Zap,
  TrendingUp,
  ShieldCheck,
  Clock,
  Coins,
  CheckCircle2,
  ArrowRight,
  PlusCircle,
  HelpCircle,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { AreaName, ConnectorType, LocationType, PowerRating } from '@/lib/types';

export default function BecomeHostPage() {
  const router = useRouter();
  const { addCharger } = useVoltStore();

  // Estimator Sliders
  const [hoursPerWeek, setHoursPerWeek] = useState(25);
  const [ratePerHour, setRatePerHour] = useState(140);

  // Computed Monthly Net
  const monthlyGross = Math.round(hoursPerWeek * ratePerHour * 4.33);
  const platformFee = Math.round(monthlyGross * 0.1);
  const monthlyHostNet = monthlyGross - platformFee;
  const annualHostNet = monthlyHostNet * 12;

  // Onboarding Wizard State
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [title, setTitle] = useState('');
  const [area, setArea] = useState<AreaName>('Whitefield');
  const [address, setAddress] = useState('');
  const [locationType, setLocationType] = useState<LocationType>('Independent House');
  const [connectorType, setConnectorType] = useState<ConnectorType>('Type 2');
  const [powerKw, setPowerKw] = useState<PowerRating>(7.4);
  const [hostRate, setHostRate] = useState(140);
  const [hostName, setHostName] = useState('Ananya Rao');
  const [accessNotes, setAccessNotes] = useState('Driveway portico with automated sliding gate.');
  const [submitted, setSubmitted] = useState(false);

  const handleFinishOnboarding = (e: React.FormEvent) => {
    e.preventDefault();

    const newCharger = {
      id: `ch-custom-${Date.now()}`,
      title: title || `${area} Private Wallbox Bay`,
      tagline: `${locationType} with ${powerKw} kW ${connectorType}`,
      area,
      address: address || `${area} Main Road, Bengaluru`,
      coordinates: [12.95 + (Math.random() - 0.5) * 0.05, 77.65 + (Math.random() - 0.5) * 0.05] as [number, number],
      locationType,
      connectorType,
      powerKw,
      ratePerHour: hostRate,
      ratePerKwh: Math.round(hostRate / 7.4),
      host: {
        id: `h-${Date.now()}`,
        name: hostName,
        tagline: 'Bengaluru EV Host',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
        verified: false, // Pending admin review
        joinedDate: 'Just now',
        rating: 5.0,
        reviewCount: 0,
        responseRate: '100%',
        badges: ['New Host', 'Pending Verification'],
      },
      photos: [
        'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80',
      ],
      amenities: ['Covered Parking', 'CCTV Security', 'WiFi'],
      accessInstructions: accessNotes,
      parkingType: 'Private Driveway' as const,
      operatingHours: {
        start: '07:00',
        end: '22:00',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      },
      noticeRequiredMinutes: 15,
      reviews: [],
      verifiedCharger: false,
      instantBook: true,
    };

    addCharger(newCharger);
    setSubmitted(true);
    setTimeout(() => {
      router.push('/host/dashboard');
    }, 1800);
  };

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Banner */}
      <section className="pt-12 pb-16 border-b border-softgrey-border dark:border-softgrey-borderDark bg-white dark:bg-charcoal-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-offwhite-200 dark:bg-charcoal-800 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5 text-electric fill-electric" />
            <span>VoltShare Host Network</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-charcoal dark:text-white max-w-3xl mx-auto leading-tight">
            Turn your idle EV wallbox into predictable monthly income.
          </h1>
          <p className="text-sm sm:text-base text-charcoal-500 max-w-2xl mx-auto">
            Most home and office chargers sit unused 80% of the day. Share your charging slot with verified neighbourhood drivers on your schedule.
          </p>
        </div>
      </section>

      {/* Interactive Dual-Slider Earnings Estimator */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 w-full">
        <div className="bg-charcoal text-white dark:bg-charcoal-800 rounded-card p-6 sm:p-10 lg:p-12 shadow-floating space-y-10">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs font-semibold uppercase tracking-widest text-electric">
              Revenue Calculator
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Estimate your monthly host earnings
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Sliders Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Slider 1: Hours per week */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-semibold text-charcoal-300">
                    Hours shared per week
                  </label>
                  <span className="font-mono text-xl font-bold text-white">
                    {hoursPerWeek} hrs / week
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="5"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full accent-electric cursor-pointer h-2 bg-charcoal-700 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-charcoal-400">
                  <span>5h (Weekend only)</span>
                  <span>30h (Evenings)</span>
                  <span>60h (Full daytime)</span>
                </div>
              </div>

              {/* Slider 2: Rate per hour */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-semibold text-charcoal-300">
                    Hourly Rate (INR)
                  </label>
                  <span className="font-mono text-xl font-bold text-white">
                    ₹{ratePerHour} / hr
                  </span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="280"
                  step="10"
                  value={ratePerHour}
                  onChange={(e) => setRatePerHour(Number(e.target.value))}
                  className="w-full accent-electric cursor-pointer h-2 bg-charcoal-700 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-charcoal-400">
                  <span>₹80 (3.3 kW Slow)</span>
                  <span>₹140 (7.4 kW AC)</span>
                  <span>₹250 (22 kW Fast)</span>
                </div>
              </div>
            </div>

            {/* Live Earnings Result Badge */}
            <div className="lg:col-span-5 bg-charcoal-900 dark:bg-charcoal-950 p-6 sm:p-8 rounded-card border border-charcoal-700 space-y-4 text-center">
              <span className="text-xs uppercase font-semibold text-charcoal-400 block">
                Estimated Net Host Payout
              </span>
              <div className="font-mono text-4xl sm:text-5xl font-extrabold text-electric">
                ₹{monthlyHostNet.toLocaleString('en-IN')}
              </div>
              <span className="text-xs text-charcoal-400 block">
                per month (after 10% platform fee)
              </span>

              <div className="pt-4 border-t border-charcoal-800 space-y-1.5 text-xs text-charcoal-300">
                <div className="flex justify-between">
                  <span>Annualized Income:</span>
                  <strong className="text-white">₹{annualHostNet.toLocaleString('en-IN')}/yr</strong>
                </div>
                <div className="flex justify-between">
                  <span>Weekly Sessions:</span>
                  <strong className="text-white">~{Math.round(hoursPerWeek / 2)} reservations</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Onboarding Form */}
      <section id="onboarding" className="max-w-3xl mx-auto px-4 sm:px-6 w-full">
        <div className="bg-white dark:bg-charcoal-900 rounded-card p-6 sm:p-10 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft space-y-8">
          <div className="text-center space-y-1">
            <h2 className="font-display font-bold text-2xl text-charcoal dark:text-white">
              List Your Charger in 3 Minutes
            </h2>
            <p className="text-xs text-charcoal-500">
              Step {currentStep} of 3: {currentStep === 1 ? 'Location & Space' : currentStep === 2 ? 'Charger Specs' : 'Pricing & Verification'}
            </p>
          </div>

          {/* Stepper Dots */}
          <div className="flex justify-center items-center gap-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-1.5 rounded-full transition-all ${
                  currentStep >= step ? 'w-10 bg-charcoal dark:bg-white' : 'w-4 bg-softgrey-border dark:bg-charcoal-700'
                }`}
              />
            ))}
          </div>

          {submitted ? (
            <div className="p-8 text-center space-y-3 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-electric-subtle text-electric flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-charcoal dark:text-white">
                Charger Submitted for Verification!
              </h3>
              <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
                Your listing has been created and sent to the admin moderation queue. Redirecting to your host dashboard...
              </p>
            </div>
          ) : (
            <form onSubmit={handleFinishOnboarding} className="space-y-6">
              {/* Step 1: Location & Space */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-in fade-in">
                  <div>
                    <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                      Listing Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Palm Meadows Villa - 7.4 kW Portico"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                        Bengaluru Locality
                      </label>
                      <select
                        value={area}
                        onChange={(e) => setArea(e.target.value as AreaName)}
                        className="w-full px-3.5 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                      >
                        <option value="Whitefield">Whitefield</option>
                        <option value="Koramangala">Koramangala</option>
                        <option value="Indiranagar">Indiranagar</option>
                        <option value="HSR Layout">HSR Layout</option>
                        <option value="Electronic City">Electronic City</option>
                        <option value="Sarjapur Road">Sarjapur Road</option>
                        <option value="Marathahalli">Marathahalli</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                        Property Type
                      </label>
                      <select
                        value={locationType}
                        onChange={(e) => setLocationType(e.target.value as LocationType)}
                        className="w-full px-3.5 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                      >
                        <option value="Independent House">Independent House / Villa</option>
                        <option value="Gated Apartment">Gated Apartment Complex</option>
                        <option value="Cafe">Cafe / Commercial Retail</option>
                        <option value="Office Tech Park">Office / Tech Park</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                      Street Address
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 14th Main Rd, Sector 2, HSR Layout"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-6 py-2.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-xs font-semibold hover:opacity-95"
                    >
                      Next: Charger Hardware →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Charger Hardware */}
              {currentStep === 2 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                        Connector Type
                      </label>
                      <select
                        value={connectorType}
                        onChange={(e) => setConnectorType(e.target.value as ConnectorType)}
                        className="w-full px-3.5 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                      >
                        <option value="Type 2">Type 2 (AC Wallbox)</option>
                        <option value="CCS2">CCS2 (DC Fast Gun)</option>
                        <option value="CHAdeMO">CHAdeMO</option>
                        <option value="3-Pin 16A">3-Pin 16A Heavy Duty</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                        Power Rating
                      </label>
                      <select
                        value={powerKw}
                        onChange={(e) => setPowerKw(Number(e.target.value) as PowerRating)}
                        className="w-full px-3.5 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                      >
                        <option value="3.3">3.3 kW (Slow 16A)</option>
                        <option value="7.4">7.4 kW (Single Phase AC)</option>
                        <option value="11">11 kW (3-Phase AC)</option>
                        <option value="22">22 kW (Commercial / Fast AC)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                      Gate & Access Instructions for Drivers
                    </label>
                    <textarea
                      rows={3}
                      value={accessNotes}
                      onChange={(e) => setAccessNotes(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="px-4 py-2.5 rounded-pill text-xs font-semibold text-charcoal dark:text-white"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="px-6 py-2.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-xs font-semibold hover:opacity-95"
                    >
                      Next: Pricing & Verification →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Pricing & ID */}
              {currentStep === 3 && (
                <div className="space-y-4 animate-in fade-in">
                  <div>
                    <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                      Your Desired Rate (₹ / hour)
                    </label>
                    <input
                      type="number"
                      required
                      min={70}
                      max={350}
                      value={hostRate}
                      onChange={(e) => setHostRate(Number(e.target.value))}
                      className="w-full px-3.5 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                    />
                    <span className="text-[11px] text-charcoal-400 mt-1 block">
                      Recommended for {powerKw} kW: ₹{powerKw >= 22 ? '220-260' : powerKw >= 11 ? '150-180' : '120-150'}/hr
                    </span>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                      Host Legal Name (matching Aadhaar/PAN)
                    </label>
                    <input
                      type="text"
                      required
                      value={hostName}
                      onChange={(e) => setHostName(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none"
                    />
                  </div>

                  <div className="p-4 rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-xs text-charcoal-600 dark:text-charcoal-300 space-y-1">
                    <div className="font-semibold text-charcoal dark:text-white flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-electric" />
                      <span>Host Verification Guarantee</span>
                    </div>
                    <p>
                      VoltShare verifies property ownership, electrical earthing, and ID before your charger is visible to drivers.
                    </p>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-4 py-2.5 rounded-pill text-xs font-semibold text-charcoal dark:text-white"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-pill bg-electric hover:bg-electric-hover text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <span>Submit Charger for Listing</span>
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
