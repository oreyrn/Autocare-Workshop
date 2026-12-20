import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/workshop';
import { useReveal } from '../hooks/useReveal';
import { WorkshopImage } from './WorkshopImage';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceName: string) => void;
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [selectedId, setSelectedId] = useState(SERVICES[0].id);
  const { ref, visible } = useReveal<HTMLElement>();

  const activeService = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];

  return (
    <section
      id="services"
      ref={ref}
      aria-labelledby="services-heading"
      className="scroll-mt-16 bg-[#F5F6F8] py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className={`max-w-[680px] reveal ${visible ? 'is-visible' : ''}`}>
          <p className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A6478]">
            What we do
          </p>
          <h2
            id="services-heading"
            className="mt-2 font-heading text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-[#111A2E] md:text-[40px]"
          >
            Mechanical repairs, servicing and diagnostics
          </h2>
          <p className="mt-4 text-[18px] leading-[1.6] text-[#5A6478]">
            Select any service below to see what we inspect and how we approach the job. No
            guesswork and no unexpected extras on the invoice.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Open hairline-divided service index list (not boxed tiles) */}
          <div className="border-t border-[#D8DCE4] lg:col-span-7">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <div key={service.id} className="border-b border-[#D8DCE4]">
                  <button
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    aria-expanded={isSelected}
                    aria-controls={`service-detail-mobile-${service.id}`}
                    className={`group flex w-full items-start gap-5 py-5 text-left transition-colors duration-150 md:py-6 ${
                      isSelected ? 'bg-white/70 px-3 -mx-3 rounded-[4px]' : 'hover:bg-white/40'
                    }`}
                  >
                    <span
                      className={`mt-1 font-heading text-lg font-bold tabular-nums transition-transform duration-150 ${
                        isSelected
                          ? 'text-[#17233F] underline decoration-[#F77009] decoration-[3px] underline-offset-4'
                          : 'text-[#5A6478] md:group-hover:translate-x-1 md:group-hover:text-[#17233F]'
                      }`}
                    >
                      {service.number}
                    </span>

                    <span className="flex-1">
                      <span className="block font-heading text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#111A2E] md:text-[23px]">
                        {service.name}
                      </span>
                      <span className="mt-1 block text-[16px] leading-[1.5] text-[#5A6478] md:text-[17px]">
                        {service.shortDescription}
                      </span>
                    </span>

                    <ArrowRight
                      className={`mt-2 h-5 w-5 shrink-0 transition-transform duration-150 ${
                        isSelected
                          ? 'translate-x-1 text-[#F77009]'
                          : 'text-[#5A6478] md:group-hover:translate-x-1 md:group-hover:text-[#111A2E]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Inline mobile accordion expansion */}
                  {isSelected && (
                    <div
                      id={`service-detail-mobile-${service.id}`}
                      className="pb-6 pt-2 lg:hidden"
                    >
                      <ServiceDetailCard
                        service={service}
                        onRequestQuote={() => onSelectServiceForQuote(service.name)}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sticky desktop detail panel */}
          <aside
            aria-label="Selected service details"
            className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block"
          >
            <ServiceDetailCard
              service={activeService}
              onRequestQuote={() => onSelectServiceForQuote(activeService.name)}
            />
          </aside>
        </div>
      </div>
    </section>
  );
}

interface ServiceDetailCardProps {
  service: (typeof SERVICES)[number];
  onRequestQuote: () => void;
}

function ServiceDetailCard({ service, onRequestQuote }: ServiceDetailCardProps) {
  const isLowRes = Boolean(service.asset.maxWidthPx);

  return (
    <div className="rounded-[4px] border border-[#D8DCE4] bg-white p-6 md:p-7">
      <div className={isLowRes ? 'mx-auto max-w-[360px]' : ''}>
        <WorkshopImage
          asset={service.asset}
          fit="native"
          className="w-full"
        />
      </div>

      <p className="mt-2.5 text-xs text-[#5A6478]">
        {service.asset.isRealWorkshop
          ? `Actual workshop photo · ${service.asset.caption}`
          : service.asset.caption}
      </p>

      <h3 className="mt-5 font-heading text-[22px] font-semibold leading-[1.25] text-[#111A2E]">
        {service.name}
      </h3>
      <p className="mt-2 text-[16px] leading-[1.6] text-[#5A6478]">{service.overview}</p>

      <h4 className="mt-5 font-heading text-[13px] font-semibold uppercase tracking-[0.1em] text-[#17233F]">
        What we check
      </h4>
      <ul className="mt-2.5 space-y-2">
        {service.checks.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[15px] leading-[1.5] text-[#111A2E]">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-[#F77009]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 border-t border-[#D8DCE4] pt-5">
        <a
          href="#contact"
          onClick={onRequestQuote}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#17233F] px-5 font-heading text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#0F1830] active:translate-y-px"
        >
          <span>Request a quote for {service.name}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
