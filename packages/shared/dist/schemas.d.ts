import { z } from 'zod';
export declare const isoDateSchema: z.ZodString;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const registerSchema: z.ZodObject<{
    firstName: z.ZodString;
    lastName: z.ZodString;
    email: z.ZodString;
    phone: z.ZodOptional<z.ZodString>;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string | undefined;
}, {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string | undefined;
}>;
export declare const availabilityQuerySchema: z.ZodObject<{
    propertyId: z.ZodOptional<z.ZodString>;
    checkIn: z.ZodString;
    checkOut: z.ZodString;
    adults: z.ZodDefault<z.ZodNumber>;
    children: z.ZodDefault<z.ZodNumber>;
    rooms: z.ZodDefault<z.ZodNumber>;
    roomTypeId: z.ZodOptional<z.ZodString>;
    minPrice: z.ZodOptional<z.ZodNumber>;
    maxPrice: z.ZodOptional<z.ZodNumber>;
    amenity: z.ZodOptional<z.ZodString>;
    sort: z.ZodDefault<z.ZodEnum<["price_asc", "price_desc", "capacity_desc", "name_asc"]>>;
}, "strip", z.ZodTypeAny, {
    sort: "price_asc" | "price_desc" | "capacity_desc" | "name_asc";
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    rooms: number;
    propertyId?: string | undefined;
    roomTypeId?: string | undefined;
    minPrice?: number | undefined;
    maxPrice?: number | undefined;
    amenity?: string | undefined;
}, {
    checkIn: string;
    checkOut: string;
    sort?: "price_asc" | "price_desc" | "capacity_desc" | "name_asc" | undefined;
    propertyId?: string | undefined;
    adults?: number | undefined;
    children?: number | undefined;
    rooms?: number | undefined;
    roomTypeId?: string | undefined;
    minPrice?: number | undefined;
    maxPrice?: number | undefined;
    amenity?: string | undefined;
}>;
export declare const quoteRequestSchema: z.ZodObject<{
    propertyId: z.ZodString;
    checkIn: z.ZodString;
    checkOut: z.ZodString;
    adults: z.ZodNumber;
    children: z.ZodDefault<z.ZodNumber>;
    items: z.ZodArray<z.ZodObject<{
        roomTypeId: z.ZodString;
        quantity: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        roomTypeId: string;
        quantity: number;
    }, {
        roomTypeId: string;
        quantity: number;
    }>, "many">;
    addonIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    couponCode: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    propertyId: string;
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    items: {
        roomTypeId: string;
        quantity: number;
    }[];
    addonIds: string[];
    couponCode?: string | undefined;
}, {
    propertyId: string;
    checkIn: string;
    checkOut: string;
    adults: number;
    items: {
        roomTypeId: string;
        quantity: number;
    }[];
    children?: number | undefined;
    addonIds?: string[] | undefined;
    couponCode?: string | undefined;
}>;
export declare const createReservationSchema: z.ZodObject<{
    quoteId: z.ZodString;
    guestName: z.ZodString;
    guestEmail: z.ZodString;
    guestPhone: z.ZodString;
    specialRequests: z.ZodOptional<z.ZodString>;
    idempotencyKey: z.ZodString;
}, "strip", z.ZodTypeAny, {
    quoteId: string;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    idempotencyKey: string;
    specialRequests?: string | undefined;
}, {
    quoteId: string;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    idempotencyKey: string;
    specialRequests?: string | undefined;
}>;
export declare const simulatePaymentSchema: z.ZodObject<{
    reservationId: z.ZodString;
    method: z.ZodEnum<["CARD_SANDBOX", "UPI_SANDBOX", "NETBANKING_SANDBOX", "CASH_DESK"]>;
    outcome: z.ZodDefault<z.ZodEnum<["SUCCEED", "FAIL", "PENDING"]>>;
    idempotencyKey: z.ZodString;
}, "strip", z.ZodTypeAny, {
    idempotencyKey: string;
    reservationId: string;
    method: "CARD_SANDBOX" | "UPI_SANDBOX" | "NETBANKING_SANDBOX" | "CASH_DESK";
    outcome: "SUCCEED" | "FAIL" | "PENDING";
}, {
    idempotencyKey: string;
    reservationId: string;
    method: "CARD_SANDBOX" | "UPI_SANDBOX" | "NETBANKING_SANDBOX" | "CASH_DESK";
    outcome?: "SUCCEED" | "FAIL" | "PENDING" | undefined;
}>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type AvailabilityQueryInput = z.infer<typeof availabilityQuerySchema>;
export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type CreateReservationInput = z.infer<typeof createReservationSchema>;
export type SimulatePaymentInput = z.infer<typeof simulatePaymentSchema>;
//# sourceMappingURL=schemas.d.ts.map