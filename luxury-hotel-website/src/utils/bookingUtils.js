"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BOOKING_PARTY_LIMITS = exports.BOOKING_STORAGE_KEY = exports.DEMO_TAX_RATE_PERCENT = void 0;
exports.parseStrictIsoDate = parseStrictIsoDate;
exports.getDefaultStayDates = getDefaultStayDates;
exports.calculateNights = calculateNights;
exports.validateStayDates = validateStayDates;
exports.calculateBookingPricing = calculateBookingPricing;
exports.generateDemoBookingReference = generateDemoBookingReference;
exports.formatDisplayDate = formatDisplayDate;
exports.isValidGuestDetails = isValidGuestDetails;
const date_fns_1 = require("date-fns");
const zod_1 = require("zod");
/**
 * Configurable demonstration tax rate percentage used for preview totals only.
 */
exports.DEMO_TAX_RATE_PERCENT = 12;
exports.BOOKING_STORAGE_KEY = 'luxury_hotel_demo_booking_v1';
exports.BOOKING_PARTY_LIMITS = {
    adults: { min: 1, max: 8 },
    children: { min: 0, max: 6 },
    rooms: { min: 1, max: 5 },
};
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/;
const DEMO_REF_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const emailSchema = zod_1.z.string().trim().email();
function parseStrictIsoDate(isoDate) {
    if (!ISO_DATE_PATTERN.test(isoDate)) {
        return null;
    }
    const parsed = (0, date_fns_1.parseISO)(isoDate);
    if (!(0, date_fns_1.isValid)(parsed)) {
        return null;
    }
    return (0, date_fns_1.format)(parsed, 'yyyy-MM-dd') === isoDate ? parsed : null;
}
function getDefaultStayDates() {
    const tomorrow = (0, date_fns_1.addDays)((0, date_fns_1.startOfToday)(), 1);
    const checkOut = (0, date_fns_1.addDays)(tomorrow, 2);
    return {
        checkIn: (0, date_fns_1.format)(tomorrow, 'yyyy-MM-dd'),
        checkOut: (0, date_fns_1.format)(checkOut, 'yyyy-MM-dd'),
    };
}
function calculateNights(checkIn, checkOut) {
    const start = parseStrictIsoDate(checkIn);
    const end = parseStrictIsoDate(checkOut);
    if (!start || !end) {
        return 0;
    }
    const diff = (0, date_fns_1.differenceInCalendarDays)(end, start);
    return diff > 0 ? diff : 0;
}
function validateStayDates(checkIn, checkOut) {
    const today = (0, date_fns_1.startOfToday)();
    const checkInDate = parseStrictIsoDate(checkIn);
    const checkOutDate = parseStrictIsoDate(checkOut);
    let checkInError;
    let checkOutError;
    if (!checkIn) {
        checkInError = 'Select a check-in date.';
    }
    else if (!checkInDate) {
        checkInError = 'Enter a valid check-in date.';
    }
    else if ((0, date_fns_1.isBefore)(checkInDate, today)) {
        checkInError = 'Check-in cannot be in the past.';
    }
    if (!checkOut) {
        checkOutError = 'Select a check-out date.';
    }
    else if (!checkOutDate) {
        checkOutError = 'Enter a valid check-out date.';
    }
    else if (checkInDate && !(0, date_fns_1.isAfter)(checkOutDate, checkInDate)) {
        checkOutError = 'Check-out must be after check-in.';
    }
    const isValidStay = !checkInError && !checkOutError;
    const nights = isValidStay ? calculateNights(checkIn, checkOut) : 0;
    return {
        isValid: isValidStay,
        ...(checkInError ? { checkInError } : {}),
        ...(checkOutError ? { checkOutError } : {}),
        nights,
    };
}
function calculateBookingPricing(room, nights, roomCount) {
    const safeNights = Number.isFinite(nights) && nights > 0 ? Math.floor(nights) : 0;
    const safeRooms = Number.isFinite(roomCount) && roomCount > 0 ? Math.floor(roomCount) : 1;
    const estimatedSubtotal = room.pricePerNight * safeNights * safeRooms;
    const estimatedDemoTaxes = Math.round(estimatedSubtotal * (exports.DEMO_TAX_RATE_PERCENT / 100));
    const estimatedDemoTotal = estimatedSubtotal + estimatedDemoTaxes;
    return {
        pricePerNight: room.pricePerNight,
        nights: safeNights,
        rooms: safeRooms,
        estimatedSubtotal,
        demoTaxRatePercent: exports.DEMO_TAX_RATE_PERCENT,
        estimatedDemoTaxes,
        estimatedDemoTotal,
        currencySymbol: room.currencySymbol,
    };
}
function generateDemoBookingReference() {
    let suffix = '';
    for (let i = 0; i < 6; i += 1) {
        const idx = Math.floor(Math.random() * DEMO_REF_CHARS.length);
        suffix += DEMO_REF_CHARS[idx];
    }
    return `DEMO-LUX-${suffix}`;
}
function formatDisplayDate(isoDate) {
    const parsed = parseStrictIsoDate(isoDate);
    if (!parsed) {
        return isoDate.trim() || 'Flexible';
    }
    return (0, date_fns_1.format)(parsed, 'EEE, MMM d, yyyy');
}
function isValidGuestDetails(guest) {
    const fullName = guest.fullName.trim();
    if (fullName.length < 2 || fullName.length > 100) {
        return false;
    }
    if (!emailSchema.safeParse(guest.email).success) {
        return false;
    }
    const phone = guest.phone.trim();
    const digitCount = phone.replace(/\D/g, '').length;
    if (!PHONE_PATTERN.test(phone) || digitCount < 7) {
        return false;
    }
    if (guest.specialRequests.length > 500) {
        return false;
    }
    return true;
}
