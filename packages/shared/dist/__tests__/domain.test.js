import { describe, expect, it } from 'vitest';
import { computeAttendanceMinutes, countNights, enumerateNights, formatCurrencyMinor, rangesOverlap, } from '../domain.js';
describe('shared domain date and money helpers', () => {
    it('enumerates half-open [checkIn, checkOut) nights accurately', () => {
        expect(enumerateNights('2026-12-01', '2026-12-04')).toEqual([
            '2026-12-01',
            '2026-12-02',
            '2026-12-03',
        ]);
        expect(countNights('2026-12-30', '2027-01-02')).toBe(3);
    });
    it('rejects checkout on or before check-in', () => {
        expect(() => enumerateNights('2026-12-05', '2026-12-05')).toThrow();
        expect(() => enumerateNights('2026-12-06', '2026-12-05')).toThrow();
    });
    it('detects half-open range overlaps and allows back-to-back turnovers', () => {
        // [Dec 1, Dec 4) and [Dec 4, Dec 7) do NOT overlap
        expect(rangesOverlap('2026-12-01', '2026-12-04', '2026-12-04', '2026-12-07')).toBe(false);
        // [Dec 1, Dec 5) and [Dec 4, Dec 7) DO overlap on Dec 4
        expect(rangesOverlap('2026-12-01', '2026-12-05', '2026-12-04', '2026-12-07')).toBe(true);
    });
    it('formats INR minor units cleanly', () => {
        expect(formatCurrencyMinor(1850000, 'INR', 'en-IN')).toContain('18,500');
    });
    it('calculates overnight attendance minutes minus break', () => {
        const inAt = new Date('2026-12-01T16:30:00Z'); // 22:00 IST
        const outAt = new Date('2026-12-02T01:00:00Z'); // 06:30 IST (+8.5h = 510m)
        expect(computeAttendanceMinutes(inAt, outAt, 30)).toBe(480);
    });
});
