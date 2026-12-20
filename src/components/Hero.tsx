import { ArrowDownRight, MapPin, Phone } from 'lucide-react';
import { ASSETS, BUSINESS } from '../data/workshop';
import { StarRating } from './StarRating';
import { WorkshopImage } from './WorkshopImage';

export function Hero() {
  return (
    <div id="top" className="relative bg-[#F5F6F8]">
      <section className="on-navy slash-bottom relative bg-[#17233F] pb-14 pt-5 md:pb-24 md:pt-14 lg:pb-28 lg:pt-16">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Mobile-first real workshop photo; right 7 cols on desktop */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="relative h-full overflow-hidden rounded-[4px] border border-[#2D3B5E]">
                <WorkshopImage
                  asset={ASSETS.heroBay}
                  fit="cover"
                  priority
                  className="aspect-[16/10] h-full w-full rounded-none sm:aspect-[4/3] lg:aspect-auto lg:min-h-[440px]"
                  imgClassName="object-[center_62%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#17233F]/25"
                />
                <p className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white/95 md:bottom-4 md:left-4 md:text-sm">
                  <span className="inline-block rounded-[2px] bg-[#0F1830]/90 px-2.5 py-1">
                    Our service bay — 4 Marie Rd, Richmond
                  </span>
                </p>
              </div>
            </div>

            {/* Text & conversion column */}
            <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5">
              <p className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#F77009]">
                Auckland Park · Richmond
              </p>

              <h1 className="mt-2 font-heading text-[30px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:mt-3 sm:text-[42px] lg:text-[50px]">
                {BUSINESS.tagline}
              </h1>

              <p className="mt-3 max-w-[48ch] text-[16px] leading-[1.55] text-[#D7DFEE] sm:mt-5 sm:text-[18px]">
                Honest mechanical repairs, routine servicing and engine diagnostics for daily
                commuters, university staff and students, and local Johannesburg drivers.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3">
                <a
                  href={BUSINESS.telHref}
                  className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-[#F77009] px-7 font-heading text-base font-semibold tracking-[0.02em] text-[#17233F] tabular-nums transition-colors duration-150 hover:bg-[#DB5F00] active:translate-y-px"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call {BUSINESS.telDisplay}</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border-2 border-white px-6 font-heading text-base font-semibold tracking-[0.02em] text-white transition-colors duration-150 hover:bg-white hover:text-[#17233F] active:translate-y-px"
                >
                  <span>Book a Service</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#2D3B5E] pt-5 text-sm text-[#B8C1D6]">
                <a
                  href={BUSINESS.reviewsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white transition-colors hover:text-[#F77009]"
                >
                  <StarRating rating={4.6} />
                  <span className="font-semibold tabular-nums">
                    {BUSINESS.rating} · {BUSINESS.reviewCount} Google reviews
                  </span>
                </a>
                <span aria-hidden="true" className="hidden text-[#2D3B5E] sm:inline">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#F77009]" aria-hidden="true" />
                  <span>{BUSINESS.hoursPrimary}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parallel 8px orange slash accent stripe */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 -mt-[36px] h-[36px] w-full md:-mt-[56px] md:h-[56px]"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          focusable="false"
        >
          <polygon points="0,0 1440,48 1440,56 0,8" fill="#F77009" />
        </svg>
      </div>
    </div>
  );
}
