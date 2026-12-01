/**
 * Date and money helpers (shared across API & Web).
 * Dates for room nights use ISO YYYY-MM-DD strings representing property-local calendar dates.
 * Booking intervals are half-open [checkIn, checkOut).
 * Money is stored in integer minor units (paise for INR: 100 paise = ₹1).
 */
export declare function parseIsoDate(dateStr: string): Date;
export declare function formatIsoDateUtc(date: Date): string;
export declare function enumerateNights(checkIn: string, checkOut: string): string[];
export declare function countNights(checkIn: string, checkOut: string): number;
/**
 * Half-open overlap check: [aStart, aEnd) overlaps [bStart, bEnd) iff aStart < bEnd && bStart < aEnd.
 */
export declare function rangesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean;
export declare function formatCurrencyMinor(minorUnits: number, currency?: string, locale?: string): string;
/**
 * Compute working minutes between two UTC timestamps minus approved break.
 */
export declare function computeAttendanceMinutes(clockIn: Date, clockOut: Date, breakMinutes?: number): number;
//# sourceMappingURL=domain.d.ts.map