import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  hasErrors,
  INITIAL_BOOKING_VALUES,
  isValidPhone,
  validateBookingForm,
} from './validation';

test('rejects completely empty booking form with all three required field errors', () => {
  const errors = validateBookingForm(INITIAL_BOOKING_VALUES);
  assert.equal(hasErrors(errors), true);
  assert.ok(errors.vehicle);
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.equal(errors.email, undefined);
});

test('accepts standard South African local and international phone formats', () => {
  assert.equal(isValidPhone('011 482 1738'), true);
  assert.equal(isValidPhone('0783315434'), true);
  assert.equal(isValidPhone('078-331-5434'), true);
  assert.equal(isValidPhone('+27 78 331 5434'), true);
  assert.equal(isValidPhone('27783315434'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abc'), false);
  assert.equal(isValidPhone(''), false);
});

test('validates optional email only when provided', () => {
  const base = {
    vehicle: '2018 BMW 320i',
    name: 'Thabo Mokoena',
    phone: '082 555 1234',
    email: '',
    service: 'Brake Service & Repair',
    notes: '',
  };
  assert.equal(hasErrors(validateBookingForm(base)), false);
  assert.equal(hasErrors(validateBookingForm({ ...base, email: 'thabo@example.co.za' })), false);
  const bad = validateBookingForm({ ...base, email: 'not-an-email' });
  assert.equal(hasErrors(bad), true);
  assert.ok(bad.email);
});

test('builds encoded WhatsApp and mailto links containing submitted details', () => {
  const values = {
    vehicle: '2017 VW Polo',
    name: 'Lerato Dlamini',
    phone: '083 111 2233',
    email: 'lerato@example.com',
    service: 'Oil Change',
    notes: 'Monday morning preferred',
  };
  const wa = buildWhatsAppUrl(values);
  assert.ok(wa.startsWith('https://wa.me/27783315434?text='));
  assert.ok(decodeURIComponent(wa).includes('2017 VW Polo'));
  assert.ok(decodeURIComponent(wa).includes('Oil Change'));

  const mail = buildMailtoUrl(values);
  assert.ok(mail.startsWith('mailto:info@acworkshop.co.za?subject='));
  assert.ok(decodeURIComponent(mail).includes('Monday morning preferred'));
});
