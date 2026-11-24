'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Zap,
  Star,
  ShieldCheck,
  MapPin,
  Clock,
  Car,
  Wifi,
  Coffee,
  CheckCircle2,
  Share2,
  Heart,
  ArrowLeft,
  ChevronRight,
  Info,
  Sparkles,
} from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { formatINR } from '@/lib/utils';
import { DynamicMap } from '@/components/map/DynamicMap';

export default function ChargerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const chargerId = params.id as string;
  const { chargers } = useVoltStore();

  const charger = chargers.find((c) => c.id === chargerId);

  const [bookingHours, setBookingHours] = useState(2);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [isCopied, setIsCopied] = useState(false);

  if (!charger) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Charger not found</h2>
        <p className="text-charcoal-500">The charger listing you requested could not be located.</p>
        <Link
          href="/explore"
          className="inline-block px-5 py-2.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal text-sm font-semibold"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  const estimatedTotal = charger.ratePerHour * bookingHours;
  const estimatedPlatformFee = Math.round(estimatedTotal * 0.1);
  const finalEstimate = estimatedTotal + estimatedPlatformFee;

  const handleShare = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard?.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Top Breadcrumb & Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-charcoal-500 dark:text-charcoal-400">
          <Link href="/explore" className="hover:text-charcoal dark:hover:text-white flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            Explore
          </Link>
          <ChevronRight className="w-3 h-3 text-charcoal-300" />
          <span>{charger.area}</span>
          <ChevronRight className="w-3 h-3 text-charcoal-300" />
          <span className="text-charcoal dark:text-white font-medium truncate max-w-[200px]">
            {charger.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-pill border border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400 dark:hover:border-charcoal-500 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{isCopied ? 'Link Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Header Info */}
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-charcoal dark:text-white">
          {charger.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-charcoal-600 dark:text-charcoal-300">
          <span className="flex items-center gap-1 font-semibold text-charcoal dark:text-white">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            {charger.host.rating} ({charger.host.reviewCount} verified reviews)
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-electric" />
            {charger.address}
          </span>
          <span>•</span>
          <span className="px-2 py-0.5 rounded-pill bg-offwhite-200 dark:bg-charcoal-800 text-[11px] font-semibold">
            {charger.locationType}
          </span>
        </div>
      </div>

      {/* Photo Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-card overflow-hidden">
        <div className="md:col-span-2 aspect-[16/10] bg-offwhite-200 dark:bg-charcoal-800 overflow-hidden">
          <img
            src={charger.photos[0]}
            alt={charger.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80';
            }}
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
          <div className="aspect-[16/10] md:aspect-auto md:h-[calc(50%-6px)] bg-offwhite-200 dark:bg-charcoal-800 overflow-hidden">
            <img
              src={charger.photos[1] || charger.photos[0]}
              alt={`${charger.title} - Portico`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1558441719-7589d311b51e?auto=format&fit=crop&w=800&q=80';
              }}
            />
          </div>
          <div className="aspect-[16/10] md:aspect-auto md:h-[calc(50%-6px)] bg-offwhite-200 dark:bg-charcoal-800 overflow-hidden">
            <img
              src={charger.photos[2] || charger.photos[0]}
              alt={`${charger.title} - Parking space`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=800&q=80';
              }}
            />
          </div>
        </div>
      </div>

      {/* Main Content & Sticky Booking Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
        {/* Left Column (Details) */}
        <div className="lg:col-span-7 space-y-10">
          
          {/* Host Card */}
          <div className="flex items-center justify-between p-5 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark shadow-soft">
            <div className="flex items-center gap-4">
              <img
                src={charger.host.avatar}
                alt={charger.host.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-electric"
              />
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display font-bold text-base text-charcoal dark:text-white">
                    Hosted by {charger.host.name}
                  </h3>
                  {charger.host.verified && (
                    <span title="Verified Host">
                      <ShieldCheck className="w-4 h-4 text-electric" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-charcoal-500 dark:text-charcoal-400">
                  {charger.host.tagline} • Host since {charger.host.joinedDate}
                </p>
                <div className="flex items-center gap-2 pt-1 text-[11px] text-charcoal-400">
                  <span>Response: {charger.host.responseRate}</span>
                </div>
              </div>
            </div>

            <div className="hidden sm:flex flex-col items-end gap-1">
              {charger.host.badges.map((b) => (
                <span
                  key={b}
                  className="px-2 py-0.5 rounded-pill bg-offwhite-200 dark:bg-charcoal-800 text-[10px] font-semibold text-charcoal-700 dark:text-charcoal-300"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Key Specifications Strip */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">
              Technical Specifications
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark">
                <span className="text-[11px] text-charcoal-400 block mb-1">Max Power</span>
                <span className="text-base font-bold text-charcoal dark:text-white flex items-center gap-1">
                  <Zap className="w-4 h-4 text-electric fill-electric" />
                  {charger.powerKw} kW
                </span>
              </div>
              <div className="p-3.5 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark">
                <span className="text-[11px] text-charcoal-400 block mb-1">Connector</span>
                <span className="text-base font-bold text-charcoal dark:text-white">
                  {charger.connectorType}
                </span>
              </div>
              <div className="p-3.5 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark">
                <span className="text-[11px] text-charcoal-400 block mb-1">Parking Bay</span>
                <span className="text-base font-bold text-charcoal dark:text-white truncate">
                  {charger.parkingType}
                </span>
              </div>
              <div className="p-3.5 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark">
                <span className="text-[11px] text-charcoal-400 block mb-1">Notice</span>
                <span className="text-base font-bold text-charcoal dark:text-white">
                  {charger.noticeRequiredMinutes === 0 ? 'Instant' : `${charger.noticeRequiredMinutes}m adv.`}
                </span>
              </div>
            </div>
          </div>

          {/* Access & Entry Instructions */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">
              Access & Parking Guide
            </h3>
            <div className="p-4 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-charcoal dark:text-white">
                <Info className="w-4 h-4 text-electric" />
                <span>How to enter upon arrival</span>
              </div>
              <p className="text-sm text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
                {charger.accessInstructions}
              </p>
              <div className="pt-2 text-xs text-charcoal-400">
                Operating daily: {charger.operatingHours.start} to {charger.operatingHours.end}
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">
              Site Amenities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {charger.amenities.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 p-3 rounded-btn bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark text-xs font-medium text-charcoal dark:text-white"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location on Map */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">
              Location Preview
            </h3>
            <div className="h-64 rounded-card overflow-hidden border border-softgrey-border dark:border-softgrey-borderDark">
              <DynamicMap
                chargers={[charger]}
                center={charger.coordinates}
                zoom={14}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-4 pt-4 border-t border-softgrey-border dark:border-softgrey-borderDark">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-charcoal dark:text-white flex items-center gap-2">
                <span>Verified Driver Reviews</span>
                <span className="text-xs font-normal text-charcoal-400">
                  ({charger.reviews.length})
                </span>
              </h3>
            </div>

            {charger.reviews.length > 0 ? (
              <div className="space-y-4">
                {charger.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-card bg-white dark:bg-charcoal-900 border border-softgrey-border dark:border-softgrey-borderDark space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={rev.userAvatar}
                          alt={rev.userName}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <div className="text-sm font-semibold text-charcoal dark:text-white">
                            {rev.userName}
                          </div>
                          <div className="text-[11px] text-charcoal-400">
                            Vehicle: {rev.vehicleModel} • {rev.date}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-charcoal-400">
                New listing! Be one of the first drivers to reserve and review this charger.
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Sticky Booking Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 bg-white dark:bg-charcoal-900 rounded-card p-6 border border-softgrey-border dark:border-softgrey-borderDark shadow-floating dark:shadow-floatingDark space-y-6">
            {/* Price Headline */}
            <div className="flex items-baseline justify-between pb-4 border-b border-softgrey-border dark:border-softgrey-borderDark">
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-charcoal dark:text-white">
                  ₹{charger.ratePerHour}
                </span>
                <span className="text-sm text-charcoal-500"> / hour</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-electric flex items-center gap-1 justify-end">
                  <Sparkles className="w-3.5 h-3.5" />
                  Instant Reserve
                </span>
                <span className="text-[10px] text-charcoal-400">6-digit OTP code</span>
              </div>
            </div>

            {/* Quick Estimator Controls */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-charcoal-700 dark:text-charcoal-300 block mb-1">
                  Charging Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-btn bg-offwhite-100 dark:bg-charcoal-800 border border-softgrey-border dark:border-softgrey-borderDark text-charcoal dark:text-white focus:outline-none focus:border-charcoal-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-charcoal-700 dark:text-charcoal-300 mb-1">
                  <span>Duration</span>
                  <span>{bookingHours} Hours</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((hrs) => (
                    <button
                      key={hrs}
                      type="button"
                      onClick={() => setBookingHours(hrs)}
                      className={`py-2 text-xs font-semibold rounded-btn transition-colors border ${
                        bookingHours === hrs
                          ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal border-transparent'
                          : 'bg-offwhite-100 dark:bg-charcoal-800 text-charcoal dark:text-white border-softgrey-border dark:border-softgrey-borderDark hover:border-charcoal-400'
                      }`}
                    >
                      {hrs} hr{hrs > 1 ? 's' : ''}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Estimated Price Breakdown */}
            <div className="space-y-2 pt-4 border-t border-softgrey-border dark:border-softgrey-borderDark text-xs">
              <div className="flex justify-between text-charcoal-600 dark:text-charcoal-400">
                <span>₹{charger.ratePerHour} × {bookingHours} hours</span>
                <span>₹{estimatedTotal}</span>
              </div>
              <div className="flex justify-between text-charcoal-600 dark:text-charcoal-400">
                <span>VoltShare Platform Fee (10%)</span>
                <span>₹{estimatedPlatformFee}</span>
              </div>
              <div className="flex justify-between text-charcoal-600 dark:text-charcoal-400">
                <span>Host Net Payout</span>
                <span className="text-electric">₹{estimatedTotal - estimatedPlatformFee}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-charcoal dark:text-white pt-2 border-t border-softgrey-border dark:border-softgrey-borderDark">
                <span>Total Estimated</span>
                <span>₹{finalEstimate}</span>
              </div>
            </div>

            {/* Direct Booking CTA */}
            <Link
              href={`/book/${charger.id}?date=${selectedDate}&duration=${bookingHours}`}
              className="w-full py-3.5 rounded-pill bg-charcoal text-white dark:bg-white dark:text-charcoal font-semibold text-sm hover:opacity-95 transition-opacity flex items-center justify-center gap-2 shadow-soft"
            >
              <span>Select Time Slot & Reserve</span>
              <ChevronRight className="w-4 h-4" />
            </Link>

            <p className="text-[11px] text-center text-charcoal-400 leading-tight">
              You won't be charged yet. Slot conflict check is executed live on the next screen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
