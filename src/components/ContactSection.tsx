import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/workshop';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  hasErrors,
  INITIAL_BOOKING_VALUES,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
} from '../utils/validation';
import { LocationSchematic } from './LocationSchematic';

interface ContactSectionProps {
  selectedService: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [values, setValues] = useState<BookingFormValues>(INITIAL_BOOKING_VALUES);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submitted, setSubmitted] = useState<BookingFormValues | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    setSubmitted(null);
    setValues((prev) => ({ ...prev, service: selectedService }));
  }, [selectedService]);

  const handleChange = (
    field: keyof BookingFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors && errors[field as keyof BookingFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validateBookingForm(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;
    setSubmitted({ ...values });
  };

  const handleReset = () => {
    setValues({ ...INITIAL_BOOKING_VALUES, service: selectedService });
    setErrors({});
    setSubmitted(null);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-[#D8DCE4] bg-white py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="max-w-[640px]">
          <p className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A6478]">
            Book or get a quote
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-heading text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-[#111A2E] md:text-[40px]"
          >
            Speak directly to the workshop
          </h2>
          <p className="mt-3 text-[18px] leading-[1.6] text-[#5A6478]">
            For the quickest booking, give us a call or send a WhatsApp message with your vehicle
            details. You can also prepare your enquiry below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 cols: direct contact discs + hours + area diagram */}
          <div className="space-y-8 lg:col-span-5">
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F77009] text-[#17233F]"
                >
                  <Phone className="h-6 w-6" strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#111A2E]">
                    Phone &amp; WhatsApp
                  </h3>
                  <p className="mt-1 text-[17px] text-[#111A2E]">
                    <span className="text-[#5A6478]">Tel: </span>
                    <a
                      href={BUSINESS.telHref}
                      className="font-semibold tabular-nums underline decoration-[#F77009] decoration-2 underline-offset-4 hover:text-[#17233F]"
                    >
                      {BUSINESS.telDisplay}
                    </a>
                  </p>
                  <p className="mt-1 text-[17px] text-[#111A2E]">
                    <span className="text-[#5A6478]">Cell: </span>
                    <a
                      href={BUSINESS.cellHref}
                      className="font-semibold tabular-nums underline decoration-[#D8DCE4] decoration-2 underline-offset-4 hover:decoration-[#F77009]"
                    >
                      {BUSINESS.cellDisplay}
                    </a>
                  </p>
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#17233F] underline decoration-[#F77009] decoration-2 underline-offset-4"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F77009] text-[#17233F]"
                >
                  <Mail className="h-6 w-6" strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#111A2E]">Email</h3>
                  <p className="mt-1 text-[17px]">
                    <a
                      href={BUSINESS.emailHref}
                      className="font-semibold text-[#111A2E] underline decoration-[#D8DCE4] decoration-2 underline-offset-4 hover:decoration-[#F77009]"
                    >
                      {BUSINESS.email}
                    </a>
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F77009] text-[#17233F]"
                >
                  <MapPin className="h-6 w-6" strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#111A2E]">Address</h3>
                  <p className="mt-1 text-[17px] leading-[1.5] text-[#111A2E]">
                    {BUSINESS.address}
                  </p>
                  <p className="text-sm text-[#5A6478]">{BUSINESS.addressNote}</p>
                </div>
              </li>
            </ul>

            <div className="border-t border-[#D8DCE4] pt-5">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#17233F]" aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#111A2E]">
                    Operating hours
                  </h3>
                  <p className="mt-1 text-[16px] font-semibold text-[#111A2E]">
                    {BUSINESS.hoursPrimary}
                  </p>
                  <p className="mt-0.5 text-sm leading-[1.5] text-[#5A6478]">
                    {BUSINESS.hoursNote}
                  </p>
                </div>
              </div>
            </div>

            <LocationSchematic />
          </div>

          {/* Right 7 cols: validated quote/booking form */}
          <div className="rounded-[4px] border border-[#D8DCE4] bg-[#F5F6F8] p-6 md:p-8 lg:col-span-7">
            {submitted ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex items-start gap-3 border-b border-[#D8DCE4] pb-5">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#067647]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-[#111A2E]">
                      Your enquiry is ready to send
                    </h3>
                    <p className="mt-1 text-[16px] leading-[1.55] text-[#5A6478]">
                      Choose WhatsApp or email below to send these details straight to our
                      workshop. Because this site does not store bookings online, sending via
                      WhatsApp, email, or calling ensures we see it immediately.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-4 rounded-[4px] border border-[#D8DCE4] bg-white p-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5A6478]">
                      Vehicle
                    </dt>
                    <dd className="mt-1 text-[16px] font-semibold text-[#111A2E]">
                      {submitted.vehicle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5A6478]">
                      Name
                    </dt>
                    <dd className="mt-1 text-[16px] font-semibold text-[#111A2E]">
                      {submitted.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5A6478]">
                      Phone
                    </dt>
                    <dd className="mt-1 text-[16px] font-semibold tabular-nums text-[#111A2E]">
                      {submitted.phone}
                    </dd>
                  </div>
                  {submitted.service && (
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5A6478]">
                        Service
                      </dt>
                      <dd className="mt-1 text-[16px] font-semibold text-[#111A2E]">
                        {submitted.service}
                      </dd>
                    </div>
                  )}
                  {submitted.email && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5A6478]">
                        Email
                      </dt>
                      <dd className="mt-1 text-[16px] text-[#111A2E]">{submitted.email}</dd>
                    </div>
                  )}
                  {submitted.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5A6478]">
                        Notes
                      </dt>
                      <dd className="mt-1 whitespace-pre-line text-[16px] text-[#111A2E]">
                        {submitted.notes}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[52px] flex-1 items-center justify-center gap-2 rounded-[4px] bg-[#F77009] px-6 font-heading text-base font-semibold text-[#17233F] transition-colors hover:bg-[#DB5F00]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoUrl(submitted)}
                    className="inline-flex h-[52px] flex-1 items-center justify-center gap-2 rounded-[4px] border-2 border-[#17233F] px-6 font-heading text-base font-semibold text-[#17233F] transition-colors hover:bg-[#17233F] hover:text-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17233F] underline decoration-[#D8DCE4] decoration-2 underline-offset-4 hover:decoration-[#F77009]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Edit or start another enquiry</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-[#D8DCE4] pb-4">
                  <h3 className="font-heading text-[22px] font-semibold text-[#111A2E]">
                    Request a quote or booking
                  </h3>
                  <p className="mt-1 text-sm text-[#5A6478]">
                    Fields marked with an asterisk (*) are required.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-sm font-semibold text-[#111A2E]"
                    >
                      Vehicle make and model *
                    </label>
                    <input
                      id="booking-vehicle"
                      name="vehicle"
                      type="text"
                      required
                      placeholder="e.g. 2018 BMW 320i or 2016 VW Polo"
                      value={values.vehicle}
                      onChange={(e) => handleChange('vehicle', e.target.value)}
                      aria-invalid={Boolean(errors.vehicle)}
                      aria-describedby={errors.vehicle ? 'booking-vehicle-error' : undefined}
                      className={`mt-1.5 h-[52px] w-full rounded-[4px] border bg-white px-4 text-base text-[#111A2E] placeholder:text-[#5A6478]/70 ${
                        errors.vehicle ? 'border-[#B42318]' : 'border-[#C3C9D4]'
                      }`}
                    />
                    {errors.vehicle && (
                      <p
                        id="booking-vehicle-error"
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.vehicle}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-[#111A2E]"
                    >
                      Your name *
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Full name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      className={`mt-1.5 h-[52px] w-full rounded-[4px] border bg-white px-4 text-base text-[#111A2E] placeholder:text-[#5A6478]/70 ${
                        errors.name ? 'border-[#B42318]' : 'border-[#C3C9D4]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="booking-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-[#111A2E]"
                    >
                      Phone number *
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="e.g. 078 331 5434"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                      className={`mt-1.5 h-[52px] w-full rounded-[4px] border bg-white px-4 text-base tabular-nums text-[#111A2E] placeholder:text-[#5A6478]/70 ${
                        errors.phone ? 'border-[#B42318]' : 'border-[#C3C9D4]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="booking-phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-semibold text-[#111A2E]"
                    >
                      Service needed (optional)
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className="mt-1.5 h-[52px] w-full rounded-[4px] border border-[#C3C9D4] bg-white px-4 text-base text-[#111A2E]"
                    >
                      <option value="">Not sure / general check</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-sm font-semibold text-[#111A2E]"
                    >
                      Email address (optional)
                    </label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'booking-email-error' : undefined}
                      className={`mt-1.5 h-[52px] w-full rounded-[4px] border bg-white px-4 text-base text-[#111A2E] placeholder:text-[#5A6478]/70 ${
                        errors.email ? 'border-[#B42318]' : 'border-[#C3C9D4]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="booking-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-notes"
                      className="block text-sm font-semibold text-[#111A2E]"
                    >
                      What are you noticing? (optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows={4}
                      placeholder="Warning lights, noises, kilometres, or preferred drop-off day"
                      value={values.notes}
                      onChange={(e) => handleChange('notes', e.target.value)}
                      className="mt-1.5 w-full rounded-[4px] border border-[#C3C9D4] bg-white px-4 py-3 text-base text-[#111A2E] placeholder:text-[#5A6478]/70"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex h-[52px] shrink-0 items-center justify-center whitespace-nowrap rounded-[4px] bg-[#F77009] px-7 font-heading text-base font-semibold tracking-[0.02em] text-[#17233F] transition-colors duration-150 hover:bg-[#DB5F00] active:translate-y-px"
                  >
                    Get a Quote
                  </button>
                  <p className="text-sm text-[#5A6478]">
                    Or call{' '}
                    <a
                      href={BUSINESS.telHref}
                      className="font-semibold text-[#111A2E] tabular-nums underline decoration-[#F77009] decoration-2 underline-offset-4"
                    >
                      {BUSINESS.telDisplay}
                    </a>{' '}
                    for urgent issues.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
