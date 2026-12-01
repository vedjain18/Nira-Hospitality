/**
 * Date and money helpers (shared across API & Web).
 * Dates for room nights use ISO YYYY-MM-DD strings representing property-local calendar dates.
 * Booking intervals are half-open [checkIn, checkOut).
 * Money is stored in integer minor units (paise for INR: 100 paise = ₹1).
 */
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export function parseIsoDate(dateStr) {
    if (!ISO_DATE_RE.test(dateStr)) {
        throw new Error(`Invalid ISO date string: ${dateStr}`);
    }
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y ||
        dt.getUTCMonth() !== m - 1 ||
        dt.getUTCDate() !== d) {
        throw new Error(`Invalid calendar date: ${dateStr}`);
    }
    return dt;
}
export function formatIsoDateUtc(date) {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}
export function enumerateNights(checkIn, checkOut) {
    const start = parseIsoDate(checkIn);
    const end = parseIsoDate(checkOut);
    if (end <= start) {
        throw new Error('Checkout date must be strictly after check-in date');
    }
    const nights = [];
    const cursor = new Date(start.getTime());
    while (cursor < end) {
        nights.push(formatIsoDateUtc(cursor));
        cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    return nights;
}
export function countNights(checkIn, checkOut) {
    return enumerateNights(checkIn, checkOut).length;
}
/**
 * Half-open overlap check: [aStart, aEnd) overlaps [bStart, bEnd) iff aStart < bEnd && bStart < aEnd.
 */
export function rangesOverlap(aStart, aEnd, bStart, bEnd) {
    const s1 = parseIsoDate(aStart).getTime();
    const e1 = parseIsoDate(aEnd).getTime();
    const s2 = parseIsoDate(bStart).getTime();
    const e2 = parseIsoDate(bEnd).getTime();
    return s1 < e2 && s2 < e1;
}
export function formatCurrencyMinor(minorUnits, currency = 'INR', locale = 'en-IN') {
    const major = minorUnits / 100;
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        maximumFractionDigits: minorUnits % 100 === 0 ? 0 : 2,
    }).format(major);
}
/**
 * Compute working minutes between two UTC timestamps minus approved break.
 */
export function computeAttendanceMinutes(clockIn, clockOut, breakMinutes = 0) {
    const diffMs = clockOut.getTime() - clockIn.getTime();
    if (diffMs < 0)
        return 0;
    const totalMinutes = Math.floor(diffMs / 60000);
    return Math.max(0, totalMinutes - Math.max(0, breakMinutes));
}
