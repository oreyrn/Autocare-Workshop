import { Maximize2 } from 'lucide-react';
import { ASSETS, type MediaAsset } from '../data/workshop';
import { useReveal } from '../hooks/useReveal';
import { WorkshopImage } from './WorkshopImage';

interface EvidenceSectionProps {
  onInspectAsset: (asset: MediaAsset) => void;
}

export function EvidenceSection({ onInspectAsset }: EvidenceSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="evidence-heading"
      className="border-t border-[#D8DCE4] bg-white py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Lead real open-engine evidence photo (portrait 3:4 kept upright) */}
          <figure className={`lg:col-span-5 reveal ${visible ? 'is-visible' : ''}`}>
            <button
              type="button"
              onClick={() => onInspectAsset(ASSETS.engineBay)}
              aria-label={`Inspect larger photo: ${ASSETS.engineBay.caption}`}
              className="group relative block w-full overflow-hidden rounded-[4px] border border-[#D8DCE4] bg-[#EEF0F4] text-left"
            >
              <WorkshopImage asset={ASSETS.engineBay} fit="native" zoomOnHover />
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#17233F]/85 text-white opacity-90 transition-opacity md:opacity-0 md:group-hover:opacity-100"
              >
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>
            <figcaption className="mt-3 text-sm leading-[1.5] text-[#5A6478]">
              <span className="font-semibold text-[#111A2E]">Actual workshop photo · </span>
              {ASSETS.engineBay.caption}
            </figcaption>
          </figure>

          {/* Editorial copy + side-by-side filter & brake disc evidence */}
          <div className="lg:col-span-7">
            <div className={`max-w-[580px] reveal ${visible ? 'is-visible' : ''}`}>
              <p className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A6478]">
                Straight-up reporting
              </p>
              <h2
                id="evidence-heading"
                className="mt-2 font-heading text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-[#111A2E] md:text-[38px]"
              >
                We show you the worn part and explain why it matters
              </h2>
              <p className="mt-4 text-[18px] leading-[1.6] text-[#5A6478]">
                Whether it is a clogged air filter, a scored brake disc or a timing chain under an
                open valve cover, you should never have to take a repair bill on faith. We keep old
                parts aside on request and walk you through what we found.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
              {/* Dirty vs new air filter (strictly capped below 400px native width) */}
              <figure className="mx-auto w-full max-w-[360px] sm:mx-0">
                <button
                  type="button"
                  onClick={() => onInspectAsset(ASSETS.airFilter)}
                  aria-label={`Inspect larger photo: ${ASSETS.airFilter.caption}`}
                  className="group relative block w-full overflow-hidden rounded-[4px] border border-[#D8DCE4] bg-[#EEF0F4] text-left"
                >
                  <WorkshopImage asset={ASSETS.airFilter} fit="native" zoomOnHover />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2.5 top-2.5 rounded-[2px] bg-[#17233F] px-2.5 py-1 font-heading text-[12px] font-semibold uppercase tracking-[0.08em] text-white"
                  >
                    Old
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 top-2.5 rounded-[2px] bg-[#F77009] px-2.5 py-1 font-heading text-[12px] font-semibold uppercase tracking-[0.08em] text-[#17233F]"
                  >
                    New
                  </span>
                </button>
                <figcaption className="mt-2.5 text-sm leading-[1.5] text-[#5A6478]">
                  {ASSETS.airFilter.caption}
                </figcaption>
              </figure>

              {/* Brake disc & caliper */}
              <figure className="mx-auto w-full max-w-[360px] sm:mx-0">
                <button
                  type="button"
                  onClick={() => onInspectAsset(ASSETS.brakeDisc)}
                  aria-label={`Inspect larger photo: ${ASSETS.brakeDisc.caption}`}
                  className="group relative block w-full overflow-hidden rounded-[4px] border border-[#D8DCE4] bg-[#EEF0F4] text-left"
                >
                  <WorkshopImage asset={ASSETS.brakeDisc} fit="native" zoomOnHover />
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 top-2.5 inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#17233F]/85 text-white opacity-90 transition-opacity md:opacity-0 md:group-hover:opacity-100"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="mt-2.5 text-sm leading-[1.5] text-[#5A6478]">
                  {ASSETS.brakeDisc.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
