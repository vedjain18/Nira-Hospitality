import { z } from 'zod';

export const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD date format');

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(80),
  lastName: z.string().trim().min(1, 'Last name is required').max(80),
  email: z.string().trim().email('Enter a valid email address'),
  phone: z.string().trim().min(7, 'Enter a valid phone number').max(20).optional(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128),
});

export const availabilityQuerySchema = z.object({
  propertyId: z.string().uuid().optional(),
  checkIn: isoDateSchema,
  checkOut: isoDateSchema,
  adults: z.coerce.number().int().min(1).max(12).default(2),
  children: z.coerce.number().int().min(0).max(8).default(0),
  rooms: z.coerce.number().int().min(1).max(6).default(1),
  roomTypeId: z.string().uuid().optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  amenity: z.string().optional(),
  sort: z.enum(['price_asc', 'price_desc', 'capacity_desc', 'name_asc']).default('price_asc'),
});

export const quoteRequestSchema = z.object({
  propertyId: z.string().uuid(),
  checkIn: isoDateSchema,
  checkOut: isoDateSchema,
  adults: z.coerce.number().int().min(1).max(12),
  children: z.coerce.number().int().min(0).max(8).default(0),
  items: z
    .array(
      z.object({
        roomTypeId: z.string().uuid(),
        quantity: z.coerce.number().int().min(1).max(6),
      }),
    )
    .min(1, 'Select at least one room'),
  addonIds: z.array(z.string().uuid()).default([]),
  couponCode: z.string().trim().max(40).optional(),
});

export const createReservationSchema = z.object({
  quoteId: z.string().uuid(),
  guestName: z.string().trim().min(2).max(120),
  guestEmail: z.string().trim().email(),
  guestPhone: z.string().trim().min(7).max(24),
  specialRequests: z.string().trim().max(1000).optional(),
  idempotencyKey: z.string().trim().min(8).max(120),
});

export const simulatePaymentSchema = z.object({
  reservationId: z.string().uuid(),
  method: z.enum(['CARD_SANDBOX', 'UPI_SANDBOX', 'NETBANKING_SANDBOX', 'CASH_DESK']),
  outcome: z.enum(['SUCCEED', 'FAIL', 'PENDING']).default('SUCCEED'),
  idempotencyKey: z.string().trim().min(8).max(120),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type AvailabilityQueryInput = z.infer<typeof availabilityQuerySchema>;
export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type CreateReservationInput = z.infer<typeof createReservationSchema>;
export type SimulatePaymentInput = z.infer<typeof simulatePaymentSchema>;
