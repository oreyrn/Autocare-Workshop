import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaAsset } from '../data/workshop';
import { stepLightboxIndex } from '../utils/gallery';
import { WorkshopImage } from './WorkshopImage';

export interface LightboxItem extends MediaAsset {
  title?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function Lightbox({ items, index, onChangeIndex, onClose }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const item = items[index];
  const canNavigate = items.length > 1;

  useEffect(() => {
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && canNavigate) {
        onChangeIndex(stepLightboxIndex(index, 1, items.length));
      } else if (event.key === 'ArrowLeft' && canNavigate) {
        onChangeIndex(stepLightboxIndex(index, -1, items.length));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [canNavigate, index, items.length, onChangeIndex, onClose]);

  if (!item) return null;

  const isPortrait = item.height > item.width;
  const widthCapClass = item.maxWidthPx
    ? 'max-w-[400px]'
    : isPortrait
      ? 'max-w-[480px]'
      : 'max-w-[820px]';

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (!canNavigate || touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    onChangeIndex(stepLightboxIndex(index, delta < 0 ? 1 : -1, items.length));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title ?? item.alt}
      className="on-navy fixed inset-0 z-50 flex flex-col bg-[#0F1830]/95 p-4 md:p-8"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="mx-auto flex w-full max-w-[1040px] items-center justify-between gap-4 pb-3"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm font-semibold tabular-nums text-[#B8C1D6]">
          {canNavigate ? `${index + 1} / ${items.length}` : 'Photo preview'}
          {item.title ? ` · ${item.title}` : ''}
        </p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#2D3B5E] bg-[#17233F] text-white transition-colors hover:border-[#F77009] hover:text-[#F77009]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative mx-auto flex min-h-0 w-full max-w-[1040px] flex-1 items-center justify-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {canNavigate && (
          <button
            type="button"
            onClick={() => onChangeIndex(stepLightboxIndex(index, -1, items.length))}
            aria-label="Previous photo"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-[#2D3B5E] bg-[#17233F] text-white transition-colors hover:border-[#F77009] hover:text-[#F77009] md:inline-flex"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        <div className="flex max-h-full w-full flex-col items-center justify-center overflow-y-auto">
          <div className={`w-full ${widthCapClass}`}>
            <WorkshopImage asset={item} fit="native" priority />
          </div>
          <p className="mt-3 max-w-[60ch] text-center text-sm leading-[1.55] text-[#D7DFEE]">
            <span className="font-semibold text-white">
              {item.isRealWorkshop ? 'Actual workshop photo · ' : 'Reference image · '}
            </span>
            {item.caption}
          </p>
        </div>

        {canNavigate && (
          <button
            type="button"
            onClick={() => onChangeIndex(stepLightboxIndex(index, 1, items.length))}
            aria-label="Next photo"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-[#2D3B5E] bg-[#17233F] text-white transition-colors hover:border-[#F77009] hover:text-[#F77009] md:inline-flex"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {canNavigate && (
        <div
          className="mx-auto mt-3 flex w-full max-w-[400px] items-center justify-between gap-3 md:hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onChangeIndex(stepLightboxIndex(index, -1, items.length))}
            className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[4px] border border-[#2D3B5E] bg-[#17233F] text-sm font-semibold text-white"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex(stepLightboxIndex(index, 1, items.length))}
            className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[4px] border border-[#2D3B5E] bg-[#17233F] text-sm font-semibold text-white"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
