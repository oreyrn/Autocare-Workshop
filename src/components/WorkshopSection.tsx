import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { ASSETS, BUSINESS, PROCESS_STEPS, type MediaAsset } from '../data/workshop';
import { useReveal } from '../hooks/useReveal';
import { StarRating } from './StarRating';
import { WorkshopImage } from './WorkshopImage';

interface WorkshopSectionProps {
  onInspectAsset: (asset: MediaAsset) => void;
}

export function WorkshopSection({ onInspectAsset }: WorkshopSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <div id="workshop" className="relative scroll-mt-16 bg-white">
      <div className="bg-[#F5F6F8]">
        <section
          ref={ref}
          aria-labelledby="workshop-heading"
          className="on-navy slash-top slash-bottom bg-[#17233F] py-20 md:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
              {/* Left 5 cols: how we work + verified Google rating fact */}
              <div className={`lg:col-span-5 reveal ${visible ? 'is-visible' : ''}`}>
                <p className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#F77009]">
                  How we work
                </p>
                <h2
                  id="workshop-heading"
                  className="mt-2 font-heading text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-white md:text-[38px]"
                >
                  A neighbourhood bay run like a proper job card
                </h2>
                <p className="mt-4 text-[17px] leading-[1.6] text-[#B8C1D6]">
                  Located just off the main Auckland Park routes in Richmond, we look after
                  everyday cars for commuters, university staff, students and nearby residents.
                </p>

                <ol className="mt-8 border-t border-[#2D3B5E]">
                  {PROCESS_STEPS.map((step) => (
                    <li
                      key={step.number}
                      className="flex items-start gap-4 border-b border-[#2D3B5E] py-5"
                    >
                      <span className="font-heading text-lg font-bold tabular-nums text-[#F77009]">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-heading text-[18px] font-semibold leading-[1.3] text-white">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[16px] leading-[1.55] text-[#B8C1D6]">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* Plain verified Google rating block — no invented quotes */}
                <div className="mt-8 rounded-[4px] border border-[#2D3B5E] bg-[#0F1830] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <StarRating rating={4.6} sizeClass="h-5 w-5" />
                      <span className="font-heading text-xl font-bold tabular-nums text-white">
                        {BUSINESS.rating}
                      </span>
                      <span className="text-sm text-[#B8C1D6]">
                        · {BUSINESS.reviewCount} Google reviews
                      </span>
                    </div>
                    <a
                      href={BUSINESS.reviewsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-white underline decoration-[#F77009] decoration-2 underline-offset-4 transition-colors hover:text-[#F77009]"
                    >
                      <span>View on Google</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right 7 cols: real workshop photography in native ratios */}
              <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-12 lg:col-span-7">
                <figure className="sm:col-span-7">
                  <button
                    type="button"
                    onClick={() => onInspectAsset(ASSETS.mechanicAtWork)}
                    aria-label={`Inspect larger photo: ${ASSETS.mechanicAtWork.caption}`}
                    className="group relative block w-full overflow-hidden rounded-[4px] border border-[#2D3B5E] text-left"
                  >
                    <WorkshopImage asset={ASSETS.mechanicAtWork} fit="native" zoomOnHover />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#0F1830]/85 text-white opacity-90 transition-opacity md:opacity-0 md:group-hover:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </button>
                  <figcaption className="mt-2.5 text-sm leading-[1.5] text-[#B8C1D6]">
                    {ASSETS.mechanicAtWork.caption}
                  </figcaption>
                </figure>

                <div className="space-y-5 sm:col-span-5">
                  <figure>
                    <button
                      type="button"
                      onClick={() => onInspectAsset(ASSETS.bmwSupportBeam)}
                      aria-label={`Inspect larger photo: ${ASSETS.bmwSupportBeam.caption}`}
                      className="group relative block w-full overflow-hidden rounded-[4px] border border-[#2D3B5E] text-left"
                    >
                      <WorkshopImage asset={ASSETS.bmwSupportBeam} fit="native" zoomOnHover />
                      <span
                        aria-hidden="true"
                        className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#0F1830]/85 text-white opacity-90 transition-opacity md:opacity-0 md:group-hover:opacity-100"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>
                    <figcaption className="mt-2 text-sm leading-[1.5] text-[#B8C1D6]">
                      {ASSETS.bmwSupportBeam.caption}
                    </figcaption>
                  </figure>

                  <div className="border-t border-[#2D3B5E] pt-4 text-sm leading-[1.6] text-[#B8C1D6]">
                    <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-[#F77009]">
                      Service bay note
                    </p>
                    <p className="mt-1.5">
                      Number plates on customer vehicles are obscured in our online photos for
                      owner privacy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
