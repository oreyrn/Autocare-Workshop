import { ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '../data/workshop';

export function LocationSchematic() {
  return (
    <div className="overflow-hidden rounded-[4px] border border-[#D8DCE4] bg-[#EEF0F4]">
      <div className="relative aspect-[16/9] w-full">
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full"
          role="img"
          aria-label="Simplified area diagram showing Auto Care Workshop at 4 Marie Road, Richmond near Auckland Park and Empire Road"
        >
          {/* Base land blocks */}
          <rect width="640" height="360" fill="#E6E9F0" />
          <rect x="24" y="24" width="160" height="110" fill="#DCE1EA" rx="2" />
          <rect x="210" y="24" width="210" height="110" fill="#DCE1EA" rx="2" />
          <rect x="446" y="24" width="170" height="110" fill="#DCE1EA" rx="2" />
          <rect x="24" y="160" width="160" height="108" fill="#DCE1EA" rx="2" />
          <rect x="210" y="160" width="120" height="108" fill="#DCE1EA" rx="2" />
          <rect x="356" y="160" width="110" height="108" fill="#DCE1EA" rx="2" />
          <rect x="492" y="160" width="124" height="108" fill="#DCE1EA" rx="2" />
          <rect x="24" y="294" width="380" height="44" fill="#DCE1EA" rx="2" />
          <rect x="430" y="294" width="186" height="44" fill="#DCE1EA" rx="2" />

          {/* Secondary roads */}
          <line x1="197" y1="0" x2="197" y2="360" stroke="#FFFFFF" strokeWidth="14" />
          <line x1="433" y1="0" x2="433" y2="360" stroke="#FFFFFF" strokeWidth="12" />
          <line x1="343" y1="147" x2="343" y2="281" stroke="#FFFFFF" strokeWidth="12" />
          <line x1="479" y1="147" x2="479" y2="281" stroke="#FFFFFF" strokeWidth="10" />

          {/* Primary arterial corridors */}
          <line x1="0" y1="147" x2="640" y2="147" stroke="#FFFFFF" strokeWidth="18" />
          <line x1="0" y1="281" x2="640" y2="281" stroke="#FFFFFF" strokeWidth="22" />

          {/* Marie Rd highlight segment */}
          <line x1="210" y1="147" x2="420" y2="147" stroke="#17233F" strokeWidth="6" />

          {/* Labels */}
          <text
            x="48"
            y="84"
            fill="#5A6478"
            fontSize="12"
            fontWeight="600"
            fontFamily="Poppins, sans-serif"
            letterSpacing="1.2"
          >
            AUCKLAND PARK
          </text>
          <text
            x="486"
            y="84"
            fill="#5A6478"
            fontSize="12"
            fontWeight="600"
            fontFamily="Poppins, sans-serif"
            letterSpacing="1.2"
          >
            RICHMOND
          </text>
          <text
            x="248"
            y="286"
            fill="#5A6478"
            fontSize="11"
            fontWeight="600"
            fontFamily="Source Sans 3, sans-serif"
            letterSpacing="0.8"
          >
            EMPIRE RD CORRIDOR
          </text>
          <text
            x="275"
            y="134"
            fill="#17233F"
            fontSize="12"
            fontWeight="700"
            fontFamily="Poppins, sans-serif"
          >
            Marie Rd
          </text>
          <text
            x="38"
            y="142"
            fill="#5A6478"
            fontSize="11"
            fontWeight="600"
            fontFamily="Source Sans 3, sans-serif"
          >
            Kingsway Ave
          </text>

          {/* Workshop pin */}
          <circle cx="315" cy="147" r="16" fill="#F77009" opacity="0.22" />
          <circle cx="315" cy="147" r="9" fill="#F77009" stroke="#17233F" strokeWidth="3" />
          <rect x="236" y="168" width="158" height="32" rx="3" fill="#17233F" />
          <text
            x="315"
            y="189"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="600"
            fontFamily="Poppins, sans-serif"
          >
            4 Marie Rd · Workshop
          </text>
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D8DCE4] bg-white px-4 py-3 text-sm">
        <span className="text-[#5A6478]">Schematic area view · {BUSINESS.address}</span>
        <a
          href={BUSINESS.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-[#17233F] underline decoration-[#F77009] decoration-2 underline-offset-4 transition-colors hover:text-[#111A2E]"
        >
          <span>Open in Google Maps</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
