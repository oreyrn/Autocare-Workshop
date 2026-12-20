import { BUSINESS } from '../data/workshop';

export interface BookingFormValues {
  vehicle: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  notes: string;
}

export interface BookingFormErrors {
  vehicle?: string;
  name?: string;
  phone?: string;
  email?: string;
}

export const INITIAL_BOOKING_VALUES: BookingFormValues = {
  vehicle: '',
  name: '',
  phone: '',
  email: '',
  service: '',
  notes: '',
};

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, '').trim();
}

export function isValidPhone(raw: string): boolean {
  const cleaned = normalizePhone(raw);
  // Accepts South African local (0XXXXXXXXX, 10 digits) or international (+27XXXXXXXXX or 27XXXXXXXXX)
  // as well as standard 9–15 digit international numbers.
  if (/^0\d{9}$/.test(cleaned)) return true;
  if (/^\+27\d{9}$/.test(cleaned)) return true;
  if (/^27\d{9}$/.test(cleaned)) return true;
  if (/^\+\d{9,15}$/.test(cleaned)) return true;
  return false;
}

export function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true; // optional field
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (values.vehicle.trim().length < 2) {
    errors.vehicle = 'Please enter your vehicle make and model (e.g. 2018 VW Polo).';
  }

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone number so we can call you back.';
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid phone number (e.g. 078 331 5434 or 011 482 1738).';
  }

  if (values.email.trim() && !isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address or leave this blank.';
  }

  return errors;
}

export function hasErrors(errors: BookingFormErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function formatBookingSummary(values: BookingFormValues): string {
  const lines = [
    `Hi ${BUSINESS.shortName}, I'd like to request a quote / booking.`,
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Vehicle: ${values.vehicle.trim()}`,
  ];

  if (values.service.trim()) {
    lines.push(`Service: ${values.service.trim()}`);
  }
  if (values.email.trim()) {
    lines.push(`Email: ${values.email.trim()}`);
  }
  if (values.notes.trim()) {
    lines.push(`Notes: ${values.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(values: BookingFormValues): string {
  const text = encodeURIComponent(formatBookingSummary(values));
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}

export function buildMailtoUrl(values: BookingFormValues): string {
  const subject = encodeURIComponent(
    `Service enquiry — ${values.vehicle.trim() || 'Vehicle'}${values.service ? ` (${values.service})` : ''}`
  );
  const body = encodeURIComponent(formatBookingSummary(values));
  return `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
}
