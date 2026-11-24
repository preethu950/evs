import { Booking, Charger, ActiveSession } from './types';

/**
 * Converts a "HH:mm" 24-hour time string to total minutes from 00:00.
 */
export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + (minutes || 0);
}

/**
 * Converts total minutes from midnight back to "HH:mm" formatted string.
 */
export function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

export interface SlotInterval {
  date: string;
  startTime: string;
  endTime: string;
}

/**
 * Pure function to check if two time ranges on the same date overlap.
 * Overlap condition: startA < endB AND endA > startB
 */
export function doIntervalsOverlap(
  slotA: { startTime: string; endTime: string },
  slotB: { startTime: string; endTime: string }
): boolean {
  const startA = timeToMinutes(slotA.startTime);
  const endA = timeToMinutes(slotA.endTime);
  const startB = timeToMinutes(slotB.startTime);
  const endB = timeToMinutes(slotB.endTime);

  return startA < endB && endA > startB;
}

/**
 * Pure double-booking verification function.
 * Validates a requested slot against all confirmed or active bookings for that charger.
 */
export function isSlotOverlapping(
  requested: SlotInterval,
  existingBookings: Array<{
    chargerId: string;
    slot: { date: string; startTime: string; endTime: string };
    status: string;
  }>,
  chargerId?: string
): { hasOverlap: boolean; conflictingBooking?: any } {
  for (const b of existingBookings) {
    if (chargerId && b.chargerId !== chargerId) continue;
    if (b.status === 'cancelled' || b.status === 'completed') continue;
    if (b.slot.date !== requested.date) continue;

    if (doIntervalsOverlap(requested, b.slot)) {
      return { hasOverlap: true, conflictingBooking: b };
    }
  }

  return { hasOverlap: false };
}

export interface ComputedSlot {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  isPast?: boolean;
  conflictReason?: string;
}

/**
 * Dynamically computes all slots for a given charger on a target date.
 * Factored from:
 * 1. Charger operating hours (e.g. 07:00 to 22:00)
 * 2. Confirmed & active bookings on that date
 * 3. Active ongoing sessions
 * 4. Current time (if today)
 */
export function computeDailySlots(
  charger: Charger,
  dateStr: string,
  durationHours: number = 2,
  bookings: Booking[] = [],
  activeSessions: ActiveSession[] = []
): ComputedSlot[] {
  const startMin = timeToMinutes(charger.operatingHours.start || '07:00');
  const endMin = timeToMinutes(charger.operatingHours.end || '22:00');
  const durationMin = durationHours * 60;
  const intervalStepMin = 60; // 1-hour step slots

  const slots: ComputedSlot[] = [];
  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];
  const isToday = dateStr === todayStr;
  const currentMinutesNow = now.getHours() * 60 + now.getMinutes();

  for (let current = startMin; current + durationMin <= endMin; current += intervalStepMin) {
    const slotStartStr = minutesToTime(current);
    const slotEndStr = minutesToTime(current + durationMin);

    const slotObj = {
      date: dateStr,
      startTime: slotStartStr,
      endTime: slotEndStr,
    };

    let isAvailable = true;
    let conflictReason: string | undefined;

    // Check if slot is already in the past
    if (isToday && current < currentMinutesNow + 30) {
      isAvailable = false;
      conflictReason = 'Past or less than 30 min advance notice';
    }

    // Check confirmed bookings overlap
    if (isAvailable) {
      const overlapCheck = isSlotOverlapping(slotObj, bookings, charger.id);
      if (overlapCheck.hasOverlap) {
        isAvailable = false;
        conflictReason = 'Already reserved by another driver';
      }
    }

    // Check active session overlap
    if (isAvailable) {
      const activeForCharger = activeSessions.find(
        (s) => s.chargerId === charger.id && (s.status === 'charging' || s.status === 'plugged_in')
      );
      if (activeForCharger && isToday) {
        const sessionStartMin = timeToMinutes(activeForCharger.startedAt.split('T')[1]?.slice(0, 5) || '00:00');
        const sessionEndMin = sessionStartMin + activeForCharger.durationMinutes;
        if (current < sessionEndMin && current + durationMin > sessionStartMin) {
          isAvailable = false;
          conflictReason = 'Charger currently in active session';
        }
      }
    }

    slots.push({
      startTime: slotStartStr,
      endTime: slotEndStr,
      isAvailable,
      isPast: isToday && current < currentMinutesNow,
      conflictReason,
    });
  }

  return slots;
}

/**
 * Calculates transparent pricing with 10% platform fee and host net earnings.
 */
export function calculatePricing(ratePerHour: number, durationHours: number) {
  const baseRate = Math.round(ratePerHour * durationHours);
  const platformFee = Math.round(baseRate * 0.1); // 10% platform fee
  const hostEarnings = baseRate - Math.round(baseRate * 0.1); // 90% host net
  const totalAmount = baseRate + platformFee;

  return {
    ratePerHour,
    durationHours,
    baseRate,
    platformFee,
    hostEarnings,
    totalAmount,
  };
}
