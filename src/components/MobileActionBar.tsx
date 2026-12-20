import { MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/workshop';

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick actions"
      className="on-navy fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-2 border-t border-[#2D3B5E] bg-[#17233F] md:hidden"
    >
      <a
        href={BUSINESS.telHref}
        className="flex h-full items-center justify-center gap-2 bg-[#F77009] font-heading text-[15px] font-semibold text-[#17233F] active:bg-[#DB5F00]"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <a
        href={BUSINESS.mapsHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full items-center justify-center gap-2 bg-[#17233F] font-heading text-[15px] font-semibold text-white active:bg-[#0F1830]"
      >
        <MapPin className="h-4 w-4 text-[#F77009]" aria-hidden="true" />
        <span>Directions</span>
      </a>
    </div>
  );
}
