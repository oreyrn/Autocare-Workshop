import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/workshop';
import { countByCategory, filterGallery, GALLERY_CATEGORIES } from '../utils/gallery';
import { useReveal } from '../hooks/useReveal';
import { WorkshopImage } from './WorkshopImage';

interface GallerySectionProps {
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const { ref, visible } = useReveal<HTMLElement>();

  const filteredItems = filterGallery(GALLERY_ITEMS, category);

  return (
    <section
      id="gallery"
      ref={ref}
      aria-labelledby="gallery-heading"
      className="scroll-mt-16 bg-[#F5F6F8] py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div
          className={`flex flex-col justify-between gap-6 lg:flex-row lg:items-end reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-[490px]">
            <p className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A6478]">
              Inside the workshop
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-heading text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-[#111A2E] md:text-[40px]"
            >
              Real bay photos and service examples
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#5A6478]">
              Select any photograph to view it full size. Actual workshop shots are labelled
              separately from illustrative service reference images.
            </p>
          </div>

          {/* Interactive category filter controls (sharp 4px workshop tabs, not pills) */}
          <div
            role="group"
            aria-label="Filter gallery by category"
            className="flex shrink-0 flex-wrap gap-1.5 lg:flex-nowrap"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = category === cat;
              const count = countByCategory(GALLERY_ITEMS, cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={isActive}
                  className={`inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] border px-3 font-heading text-[14px] font-semibold transition-colors duration-150 ${
                    isActive
                      ? 'border-[#17233F] bg-[#17233F] text-white'
                      : 'border-[#D8DCE4] bg-white text-[#111A2E] hover:border-[#17233F]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      isActive ? 'text-[#F77009]' : 'text-[#5A6478]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Naturally-proportioned masonry columns preserving every native aspect ratio */}
        <div
          data-testid="gallery-grid"
          className="mt-9 columns-1 gap-3 sm:columns-2 lg:columns-3"
        >
          {filteredItems.map((item, index) => (
            <figure key={item.id} className="mb-3 break-inside-avoid">
              <button
                type="button"
                onClick={() => onOpenLightbox(filteredItems, index)}
                aria-label={`Open ${item.title} in lightbox`}
                className="group block w-full overflow-hidden rounded-[4px] border border-[#D8DCE4] bg-white text-left transition-colors duration-150 hover:border-[#17233F]"
              >
                <div className="relative">
                  <WorkshopImage
                    asset={item}
                    fit="native"
                    zoomOnHover
                    className="rounded-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#17233F]/85 text-white opacity-0 transition-opacity duration-150 md:group-hover:opacity-100"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <figcaption className="px-3.5 py-2.5">
                  <span className="block font-heading text-[15px] font-semibold text-[#111A2E]">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#5A6478]">
                    {item.isRealWorkshop ? 'Workshop photo' : 'Reference image'} · {item.category}
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
