import { create } from 'zustand';
import { Charger, Booking, ActiveSession, FilterState, AreaName, DisputeTicket } from './types';
import { INITIAL_CHARGERS } from './data/chargers';

const syncChannel =
  typeof window !== 'undefined' && 'BroadcastChannel' in window
    ? new BroadcastChannel('voltshare_state_sync')
    : null;

function broadcastState(payload: {
  bookings?: Booking[];
  activeSession?: ActiveSession | null;
}) {
  try {
    syncChannel?.postMessage(payload);
  } catch {
    // Ignore broadcast failures
  }
}

interface VoltStore {
  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Search & Filters
  filters: FilterState;
  setSearchQuery: (query: string) => void;
  setSelectedArea: (area: AreaName | 'All') => void;
  toggleConnectorType: (type: any) => void;
  togglePowerRating: (power: any) => void;
  setMaxPrice: (price: number) => void;
  setOnlyVerified: (val: boolean) => void;
  setInstantBookOnly: (val: boolean) => void;
  setAvailableNowOnly: (val: boolean) => void;
  resetFilters: () => void;

  // Selected Charger & Map Sync
  selectedChargerId: string | null;
  hoveredChargerId: string | null;
  setSelectedChargerId: (id: string | null) => void;
  setHoveredChargerId: (id: string | null) => void;

  // Global Command Palette
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;

  // Data & State
  chargers: Charger[];
  bookings: Booking[];
  activeSession: ActiveSession | null;
  disputes: DisputeTicket[];

  // Actions
  addBooking: (booking: Booking) => void;
  cancelBooking: (bookingId: string) => void;
  verifyGateOtp: (
    enteredOtp: string,
    targetBookingId?: string,
    autoStart?: boolean
  ) => {
    ok: boolean;
    message: string;
    booking?: Booking;
  };
  startSession: (bookingId: string) => void;
  endSession: () => void;
  tickSession: () => void;
  addCharger: (charger: Charger) => void;
  verifyChargerAdmin: (chargerId: string, approved: boolean) => void;
  addDispute: (ticket: DisputeTicket) => void;
  resolveDispute: (disputeId: string, resolution: string) => void;
}

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  selectedArea: 'All',
  connectorTypes: [],
  powerRatings: [],
  maxPrice: 300,
  onlyVerified: false,
  instantBookOnly: false,
  availableNowOnly: false,
  locationTypes: [],
};

// Seed realistic initial bookings
const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-901',
    bookingCode: 'VS-8492',
    chargerId: 'ch-1',
    chargerTitle: 'The Palms Villa - Fast AC Bay',
    chargerArea: 'Whitefield',
    chargerAddress: 'Inner Circle Rd, Whitefield Palm Meadows, Bengaluru',
    hostName: 'Vikramaditya Rao',
    hostPhone: '+91 98450 12839',
    driverName: 'Preetham Gowda',
    driverPhone: '+91 98860 41203',
    vehicleModel: 'Tata Nexon EV Max',
    connectorType: 'Type 2',
    powerKw: 7.4,
    slot: {
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
      startTime: '10:00',
      endTime: '12:00',
      durationHours: 2,
    },
    baseAmount: 280,
    platformFee: 28,
    hostEarnings: 252,
    totalAmount: 308,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    paymentMethod: 'UPI',
    otpVerifiedByHost: false,
  },
  {
    id: 'bk-902',
    bookingCode: 'VS-3148',
    chargerId: 'ch-2',
    chargerTitle: 'Brew & Volt - Roastery Cafe Slot',
    chargerArea: 'Indiranagar',
    chargerAddress: '100ft Road, 12th Main, HAL 2nd Stage, Indiranagar',
    hostName: 'Kavita Menon',
    hostPhone: '+91 99001 88472',
    driverName: 'Preetham Gowda',
    driverPhone: '+91 98860 41203',
    vehicleModel: 'Tata Nexon EV Max',
    connectorType: 'CCS2',
    powerKw: 22,
    slot: {
      date: new Date(Date.now() - 172800000).toISOString().split('T')[0], // 2 days ago
      startTime: '16:00',
      endTime: '17:00',
      durationHours: 1,
    },
    baseAmount: 240,
    platformFee: 24,
    hostEarnings: 216,
    totalAmount: 264,
    status: 'completed',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    paymentMethod: 'UPI',
    otpVerifiedByHost: true,
  },
];

const INITIAL_DISPUTES: DisputeTicket[] = [
  {
    id: 'disp-101',
    bookingId: 'bk-890',
    chargerTitle: 'Sarjapur Wipro Circle - GreenTree Bay',
    reportedBy: 'driver',
    category: 'Parking Blocked',
    status: 'open',
    createdAt: '2026-11-18T14:20:00Z',
    description: 'A non-EV petrol vehicle was parked in slot B-08 upon arrival.',
    resolution: undefined,
  },
  {
    id: 'disp-102',
    bookingId: 'bk-842',
    chargerTitle: 'CyberPark Oasis - Tech Park Basement B1',
    reportedBy: 'driver',
    category: 'Power Tripped',
    status: 'resolved',
    createdAt: '2026-11-15T09:10:00Z',
    description: 'Station tripped 15 minutes into session. Host promptly rebooted breaker.',
    resolution: 'Refund of 50% issued to driver wallet.',
  },
];

export const useVoltStore = create<VoltStore>((set, get) => ({
  isDarkMode: false,
  toggleDarkMode: () => {
    const nextState = !get().isDarkMode;
    if (typeof document !== 'undefined') {
      if (nextState) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
    set({ isDarkMode: nextState });
  },

  filters: DEFAULT_FILTERS,
  setSearchQuery: (searchQuery) =>
    set((state) => ({ filters: { ...state.filters, searchQuery } })),
  setSelectedArea: (selectedArea) =>
    set((state) => ({ filters: { ...state.filters, selectedArea } })),
  toggleConnectorType: (type) =>
    set((state) => {
      const exists = state.filters.connectorTypes.includes(type);
      return {
        filters: {
          ...state.filters,
          connectorTypes: exists
            ? state.filters.connectorTypes.filter((t) => t !== type)
            : [...state.filters.connectorTypes, type],
        },
      };
    }),
  togglePowerRating: (power) =>
    set((state) => {
      const exists = state.filters.powerRatings.includes(power);
      return {
        filters: {
          ...state.filters,
          powerRatings: exists
            ? state.filters.powerRatings.filter((p) => p !== power)
            : [...state.filters.powerRatings, power],
        },
      };
    }),
  setMaxPrice: (maxPrice) =>
    set((state) => ({ filters: { ...state.filters, maxPrice } })),
  setOnlyVerified: (onlyVerified) =>
    set((state) => ({ filters: { ...state.filters, onlyVerified } })),
  setInstantBookOnly: (instantBookOnly) =>
    set((state) => ({ filters: { ...state.filters, instantBookOnly } })),
  setAvailableNowOnly: (availableNowOnly) =>
    set((state) => ({ filters: { ...state.filters, availableNowOnly } })),
  resetFilters: () => set({ filters: DEFAULT_FILTERS }),

  selectedChargerId: null,
  hoveredChargerId: null,
  setSelectedChargerId: (id) => set({ selectedChargerId: id }),
  setHoveredChargerId: (id) => set({ hoveredChargerId: id }),

  isCommandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),

  chargers: INITIAL_CHARGERS,
  bookings: INITIAL_BOOKINGS,
  activeSession: null,
  disputes: INITIAL_DISPUTES,

  addBooking: (booking) => {
    set((state) => ({ bookings: [booking, ...state.bookings] }));
    broadcastState({ bookings: get().bookings });
  },

  cancelBooking: (bookingId) => {
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      ),
    }));
    broadcastState({ bookings: get().bookings });
  },

  verifyGateOtp: (enteredOtp, targetBookingId, autoStart = true) => {
    const cleanInput = enteredOtp.trim().toUpperCase().replace(/^VS-?/, '');
    if (!cleanInput || cleanInput.length < 4) {
      return {
        ok: false,
        message: 'Enter the 4-digit booking code (e.g. VS-5093 or 5093).',
      };
    }

    const candidates = get().bookings.filter(
      (b) =>
        b.status === 'confirmed' &&
        (!targetBookingId || b.id === targetBookingId)
    );

    const matched = candidates.find(
      (b) => b.bookingCode.toUpperCase().replace(/^VS-?/, '') === cleanInput
    );

    if (!matched) {
      return {
        ok: false,
        message: targetBookingId
          ? 'OTP does not match this driver reservation. Please re-check with the driver.'
          : 'Invalid OTP code. No confirmed reservation matches this code — deny gate entry.',
      };
    }

    const verifiedAt = new Date().toISOString();
    const shouldStartNow = autoStart && !get().activeSession;

    const updatedBooking: Booking = {
      ...matched,
      otpVerifiedByHost: true,
      otpVerifiedAt: verifiedAt,
      status: shouldStartNow ? 'active' : matched.status,
    };

    let nextActiveSession = get().activeSession;
    if (shouldStartNow) {
      nextActiveSession = {
        bookingId: matched.id,
        chargerId: matched.chargerId,
        chargerTitle: matched.chargerTitle,
        startedAt: verifiedAt,
        durationMinutes: matched.slot.durationHours * 60,
        elapsedSeconds: 0,
        status: 'charging',
        energyDeliveredKwh: 0.1,
        currentPowerKw: matched.powerKw,
        manualConfirmedStart: true,
        manualConfirmedEnd: false,
      };
    }

    set((state) => ({
      activeSession: nextActiveSession,
      bookings: state.bookings.map((b) =>
        b.id === matched.id ? updatedBooking : b
      ),
    }));
    broadcastState({ bookings: get().bookings, activeSession: get().activeSession });

    return {
      ok: true,
      message: shouldStartNow
        ? `OTP verified for ${matched.driverName} (${matched.vehicleModel}). Charging service has started!`
        : `Verified ${matched.driverName} (${matched.vehicleModel}) for ${matched.slot.startTime}–${matched.slot.endTime}.`,
      booking: updatedBooking,
    };
  },

  startSession: (bookingId) => {
    const booking = get().bookings.find((b) => b.id === bookingId);
    if (!booking || !booking.otpVerifiedByHost) return;

    const newSession: ActiveSession = {
      bookingId,
      chargerId: booking.chargerId,
      chargerTitle: booking.chargerTitle,
      startedAt: new Date().toISOString(),
      durationMinutes: booking.slot.durationHours * 60,
      elapsedSeconds: 0,
      status: 'charging',
      energyDeliveredKwh: 0.1,
      currentPowerKw: booking.powerKw,
      manualConfirmedStart: true,
      manualConfirmedEnd: false,
    };

    set((state) => ({
      activeSession: newSession,
      bookings: state.bookings.map((b) =>
        b.id === bookingId ? { ...b, status: 'active' } : b
      ),
    }));
    broadcastState({ bookings: get().bookings, activeSession: get().activeSession });
  },

  endSession: () => {
    const session = get().activeSession;
    if (!session) return;

    set((state) => ({
      activeSession: null,
      bookings: state.bookings.map((b) =>
        b.id === session.bookingId ? { ...b, status: 'completed' } : b
      ),
    }));
    broadcastState({ bookings: get().bookings, activeSession: null });
  },

  tickSession: () => {
    const session = get().activeSession;
    if (!session || session.status !== 'charging') return;

    const nextSeconds = session.elapsedSeconds + 1;
    // Energy delivered = (power in kW * hours elapsed)
    const hoursElapsed = nextSeconds / 3600;
    const energy = Number((session.currentPowerKw * hoursElapsed).toFixed(2));

    set({
      activeSession: {
        ...session,
        elapsedSeconds: nextSeconds,
        energyDeliveredKwh: Math.max(0.1, energy),
      },
    });
  },

  addCharger: (charger) =>
    set((state) => ({ chargers: [charger, ...state.chargers] })),

  verifyChargerAdmin: (chargerId, approved) =>
    set((state) => ({
      chargers: state.chargers.map((c) =>
        c.id === chargerId ? { ...c, verifiedCharger: approved } : c
      ),
    })),

  addDispute: (ticket) =>
    set((state) => ({ disputes: [ticket, ...state.disputes] })),

  resolveDispute: (disputeId, resolution) =>
    set((state) => ({
      disputes: state.disputes.map((d) =>
        d.id === disputeId ? { ...d, status: 'resolved', resolution } : d
      ),
    })),
}));

if (syncChannel) {
  syncChannel.onmessage = (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    useVoltStore.setState((prev) => ({
      ...(data.bookings ? { bookings: data.bookings } : {}),
      ...(data.activeSession !== undefined ? { activeSession: data.activeSession } : {}),
    }));
  };
}
