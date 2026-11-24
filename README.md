# VoltShare — Peer-to-Peer EV Charging Marketplace
*Bengaluru, India*

> **Tagline:** Charge anywhere. Share everywhere.  
> **Subline:** Your neighbourhood is your charging network.  
> **Design Language:** Uber-grade mobility focus + Airbnb host trust + Linear micro-interactions.

---

## ⚡ Overview

VoltShare connects private and semi-private EV charger owners (homes, apartment complexes, cafes, offices) with EV drivers in Bengaluru. Drivers reserve guaranteed charging slots in residential porticos, basements, and commercial cafes; charger hosts monetize unused electrical capacity during work and overnight hours.

### Key Highlights
- **Map-First Discovery:** Powered by Leaflet with CartoDB Positron / Dark Matter monochrome tiles (zero API keys required). Custom animated status pins with soft pulsing rings.
- **Pure Dynamic Availability Logic:** Availability is computed on-the-fly from charger operating hours, confirmed reservations, and active charging sessions. Overlaps are strictly prevented via pure function algorithms (`isSlotOverlapping`).
- **Transparent Agreed Pricing:** Illustrative base charging rate + 10% platform fee + 90% net host payout.
- **6-Digit OTP Booking Pass:** Secure, time-bounded code (e.g. `VS-8492`) shared with the host or apartment security guard upon arrival.
- **Global Command Palette:** Press `Cmd+K` (or `Ctrl+K`) anywhere to jump instantly to Whitefield, Koramangala, Indiranagar, HSR Layout, Electronic City, or filter by connector type.
- **Theme Polish:** Restrained Charcoal (`#15191D`), Off-white (`#F7F8F7`), Electric green (`#16A36A`), and Soft grey (`#E8ECEA`), with a high-contrast dark theme toggle.

---

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS + Custom CSS Variables + Radix-grade UI components
- **Motion & Icons:** Framer Motion + Lucide React (no emojis, no cartoon illustrations)
- **Maps:** Leaflet + CartoDB Positron / Dark Matter tiles (OpenStreetMap-based, zero cost)
- **State Store:** Zustand with pure algorithmic availability calculators
- **Typography:** Inter (UI) + Inter Tight (Display) via native CSS stacks

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+ (tested on Node v20/v26)
- npm, pnpm, or yarn

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm run start
```

---

## 🗺 Application Routes

| Route | Purpose | Key Features |
|---|---|---|
| `/` | **Home** | Instant search, quick flyTo chips, live map preview, 3-step flow, trust strip, host CTA |
| `/explore` | **Explore Split View** | Desktop 50/50 map+list sync, mobile map/list bottom toggle, connector & power filters |
| `/chargers/[id]` | **Charger Detail** | Photo gallery, host verification badge, specs, access instructions, amenities, sticky card |
| `/book/[id]` | **Booking Flow** | Computed slot picker, double-booking rejection alert, live pricing breakdown, mock UPI & OTP confirmation |
| `/dashboard` | **Driver Dashboard** | Live active session countdown with manual start/stop confirmation, booking history, PDF tax invoices |
| `/host` | **Become a Host** | Interactive dual-slider earnings estimator (hours/week + price), 3-step listing wizard |
| `/host/dashboard` | **Host Operations** | 6-month earnings bar chart, operating hours editor, active days toggle, bank payout history |
| `/how-it-works` | **Trust & Safety** | 4 verification pillars, OTP security, dispute policy, cancellation rules, transparency statement |
| `/admin` | **Admin Console** | Host charger verification queue (approve/reject), platform bookings table, dispute tickets |

---

## 🔄 Backend Migration Guide

VoltShare is architected with clear boundaries separating state, availability logic, and presentation. Follow these steps to swap the mock store for production databases and payment rails:

### 1. Database: PostgreSQL via Supabase

Replace `src/lib/store.ts` calls with Supabase Client queries:

```sql
-- Chargers Table
create table public.chargers (
  id uuid primary key default gen_random_uuid(),
  host_id uuid references auth.users(id),
  title text not null,
  area text not null,
  address text not null,
  latitude double precision not null,
  longitude double precision not null,
  location_type text not null,
  connector_type text not null,
  power_kw numeric not null,
  rate_per_hour integer not null,
  access_instructions text not null,
  is_verified boolean default false,
  created_at timestamptz default now()
);

-- Bookings Table with Row-Level Security
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_code text unique not null,
  charger_id uuid references public.chargers(id),
  driver_id uuid references auth.users(id),
  booking_date date not null,
  start_time time not null,
  end_time time not null,
  total_amount integer not null,
  status text check (status in ('confirmed', 'active', 'completed', 'cancelled')),
  payment_method text not null,
  created_at timestamptz default now()
);

-- Constraint preventing overlapping bookings on database level:
create extension btree_gist;
alter table public.bookings
  add constraint prevent_double_booking
  exclude using gist (
    charger_id with =,
    booking_date with =,
    tsrange(
      (booking_date || ' ' || start_time)::timestamp,
      (booking_date || ' ' || end_time)::timestamp
    ) with &&
  ) where (status in ('confirmed', 'active'));
```

### 2. Payment Gateway: Razorpay (India UPI / Cards)

In `src/app/book/[id]/page.tsx`, replace the mock payment step with the Razorpay Standard Checkout SDK:

```typescript
// 1. Install razorpay SDK: npm install razorpay
// 2. Client-side trigger:
const options = {
  key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  amount: pricing.totalAmount * 100, // paise
  currency: "INR",
  name: "VoltShare Bengaluru",
  description: `EV Slot ${selectedSlot.startTime}-${selectedSlot.endTime}`,
  order_id: razorpayOrderId, // created via /api/checkout/order
  handler: function (response: any) {
    // Verify signature on backend & save booking
    confirmBooking(response.razorpay_payment_id);
  },
  prefill: {
    name: driverName,
    contact: driverPhone,
  },
  theme: {
    color: "#15191D",
  },
};
const rzp = new (window as any).Razorpay(options);
rzp.open();
```

---

## ⚖️ Honesty & Compliance Rules

- **Manual Start/End Confirmation:** VoltShare does not claim proprietary remote telemetry activation; sessions are initiated and concluded via host/driver confirmation.
- **Fixed Agreed Slot Price:** Pricing is calculated per hour as agreed in advance with no unannounced surge pricing.
- **Demo Platform:** All initial charger locations, host profiles, and reviews are simulated demonstration data calibrated for Bengaluru mobility hubs.
