export type ConnectorType = 'Type 2' | 'CCS2' | 'CHAdeMO' | '3-Pin 16A';

export type PowerRating = 3.3 | 7.4 | 11 | 22; // kW

export type LocationType = 'Independent House' | 'Gated Apartment' | 'Cafe' | 'Office Tech Park';

export type AreaName =
  | 'Whitefield'
  | 'Koramangala'
  | 'Indiranagar'
  | 'HSR Layout'
  | 'Electronic City'
  | 'Sarjapur Road'
  | 'Marathahalli';

export interface Host {
  id: string;
  name: string;
  tagline: string;
  avatar: string;
  verified: boolean;
  joinedDate: string;
  rating: number;
  reviewCount: number;
  responseRate: string;
  badges: string[];
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  vehicleModel: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Charger {
  id: string;
  title: string;
  tagline: string;
  area: AreaName;
  address: string;
  coordinates: [number, number]; // [lat, lng]
  locationType: LocationType;
  connectorType: ConnectorType;
  powerKw: PowerRating;
  ratePerHour: number; // INR
  ratePerKwh?: number;
  host: Host;
  photos: string[];
  amenities: string[];
  accessInstructions: string;
  parkingType: 'Dedicated Bay' | 'Private Driveway' | 'Basement Bay B1' | 'Visitor Parking' | 'Ground Porch';
  operatingHours: {
    start: string; // "07:00"
    end: string;   // "23:00"
    days: string[];
  };
  noticeRequiredMinutes: number;
  reviews: Review[];
  verifiedCharger: boolean;
  instantBook: boolean;
}

export interface BookingSlot {
  date: string; // YYYY-MM-DD
  startTime: string; // "09:00"
  endTime: string;   // "11:00"
  durationHours: number;
}

export interface Booking {
  id: string;
  bookingCode: string; // 6-digit OTP code e.g. "VS-4821"
  chargerId: string;
  chargerTitle: string;
  chargerArea: AreaName;
  chargerAddress: string;
  hostName: string;
  hostPhone: string;
  driverName: string;
  driverPhone: string;
  vehicleModel: string;
  connectorType: ConnectorType;
  powerKw: PowerRating;
  slot: BookingSlot;
  baseAmount: number;
  platformFee: number;
  hostEarnings: number;
  totalAmount: number;
  status: 'confirmed' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
  paymentMethod: 'UPI' | 'Card';
  otpVerifiedByHost?: boolean;
  otpVerifiedAt?: string;
}

export interface ActiveSession {
  bookingId: string;
  chargerId: string;
  chargerTitle: string;
  startedAt: string;
  durationMinutes: number;
  elapsedSeconds: number;
  status: 'plugged_in' | 'charging' | 'paused' | 'completed';
  energyDeliveredKwh: number;
  currentPowerKw: number;
  manualConfirmedStart: boolean;
  manualConfirmedEnd: boolean;
}

export interface FilterState {
  searchQuery: string;
  selectedArea: AreaName | 'All';
  connectorTypes: ConnectorType[];
  powerRatings: PowerRating[];
  maxPrice: number;
  onlyVerified: boolean;
  instantBookOnly: boolean;
  availableNowOnly: boolean;
  locationTypes: LocationType[];
}

export interface DisputeTicket {
  id: string;
  bookingId: string;
  chargerTitle: string;
  reportedBy: 'driver' | 'host';
  category: 'Charger Inaccessible' | 'Power Tripped' | 'Parking Blocked' | 'Connector Incompatible' | 'Overstay';
  status: 'open' | 'investigating' | 'resolved';
  createdAt: string;
  description: string;
  resolution?: string;
}
