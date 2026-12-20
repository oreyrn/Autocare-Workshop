import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { MediaAsset } from '../data/workshop';

const ASPECT_CLASS_MAP: Record<string, string> = {
  'hero-bay': 'aspect-[1079/810]',
  'engine-bay': 'aspect-[1079/1440]',
  'bmw-support-beam': 'aspect-[4316/3240]',
  'mechanic-at-work': 'aspect-[3237/4326]',
  'bay-portrait': 'aspect-[1079/1440]',
  'bay-wide': 'aspect-[876/688]',
  'air-filter': 'aspect-[400/533]',
  'brake-disc': 'aspect-[736/981]',
  suspension: 'aspect-square',
  'engine-oil': 'aspect-square',
  'battery-test': 'aspect-square',
  transmission: 'aspect-square',
};

const PLATE_MASK_CLASSES: Record<string, string[]> = {
  'bmw-support-beam': [
    'left-[1%] top-[86%] w-[38%] h-[15%] rotate-[18deg] bg-[#E8ECF2]/80 backdrop-blur-md',
  ],
  'mechanic-at-work': [
    'left-[58.4%] top-[48%] w-[5.2%] h-[4.8%] bg-[#D9DFE8]/85 backdrop-blur-md',
  ],
  'bay-portrait': [
    'left-[7.2%] top-[45.8%] w-[12.4%] h-[3.5%] rotate-[1deg] bg-[#E3E7EE]/85 backdrop-blur-md',
    'left-[73%] top-[47.8%] w-[17.4%] h-[3.4%] bg-[#E3E7EE]/85 backdrop-blur-md',
  ],
  'bay-wide': [
    'left-[32.8%] top-[42.4%] w-[9.8%] h-[3.6%] bg-[#E3E7EE]/85 backdrop-blur-md',
    'left-[74.4%] top-[48.2%] w-[8.4%] h-[3.4%] bg-[#E3E7EE]/85 backdrop-blur-md',
  ],
};

interface WorkshopImageProps {
  asset: MediaAsset;
  className?: string;
  imgClassName?: string;
  /** Keep native aspect ratio (recommended whenever plateMasks are used). */
  fit?: 'native' | 'contain' | 'cover';
  priority?: boolean;
  /** Subtle hover zoom inside overflow-hidden frame (desktop only). */
  zoomOnHover?: boolean;
}

export function WorkshopImage({
  asset,
  className = '',
  imgClassName = '',
  fit = 'native',
  priority = false,
  zoomOnHover = false,
}: WorkshopImageProps) {
  const [failed, setFailed] = useState(false);
  const aspectClass = ASPECT_CLASS_MAP[asset.id] ?? 'aspect-[4/3]';
  const masks = PLATE_MASK_CLASSES[asset.id] ?? [];

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 rounded-[4px] bg-[#EEF0F4] px-4 py-10 text-center text-sm text-[#5A6478] ${
          fit === 'native' ? aspectClass : ''
        } ${className}`}
        role="img"
        aria-label={asset.alt}
      >
        <ImageOff className="h-6 w-6 text-[#5A6478]" aria-hidden="true" />
        <span>Image unavailable</span>
      </div>
    );
  }

  const wrapperAspect = fit === 'native' ? aspectClass : '';
  const objectClass =
    fit === 'contain' ? 'object-contain bg-[#EEF0F4]' : 'object-cover';

  return (
    <div
      className={`relative overflow-hidden rounded-[4px] bg-[#EEF0F4] ${wrapperAspect} ${className}`}
    >
      <img
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`block h-full w-full ${objectClass} ${
          zoomOnHover
            ? 'transition-transform duration-300 ease-out md:group-hover:scale-[1.02]'
            : ''
        } ${imgClassName}`}
      />

      {asset.brightOverlay && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#17233F]/30 via-[#17233F]/10 to-transparent"
        />
      )}

      {fit === 'native' &&
        masks.map((maskClass, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={`pointer-events-none absolute rounded-[2px] ${maskClass}`}
          />
        ))}
    </div>
  );
}
