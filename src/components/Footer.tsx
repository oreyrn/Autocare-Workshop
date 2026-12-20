import { BUSINESS, NAV_LINKS } from '../data/workshop';
import { StarRating } from './StarRating';

export function Footer() {
  return (
    <footer className="on-navy bg-[#17233F] text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" aria-label={`${BUSINESS.name} — Back to top`} className="inline-block">
              <img
                src={BUSINESS.logoSrc}
                alt={BUSINESS.name}
                width={4134}
                height={1181}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-11 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-[38ch] text-[16px] leading-[1.6] text-[#B8C1D6]">
              {BUSINESS.tagline}.
            </p>
            <a
              href={BUSINESS.reviewsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-white hover:text-[#F77009]"
            >
              <StarRating rating={4.6} />
              <span className="font-semibold tabular-nums">
                {BUSINESS.rating} · {BUSINESS.reviewCount} Google reviews
              </span>
            </a>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#F77009]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-[#D7DFEE] transition-colors hover:text-white hover:underline hover:decoration-[#F77009] hover:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#F77009]">
              Workshop details
            </h2>
            <ul className="mt-4 space-y-2 text-[15px] text-[#D7DFEE]">
              <li>{BUSINESS.address}</li>
              <li>
                Tel:{' '}
                <a href={BUSINESS.telHref} className="tabular-nums hover:text-white">
                  {BUSINESS.telDisplay}
                </a>
              </li>
              <li>
                Cell:{' '}
                <a href={BUSINESS.cellHref} className="tabular-nums hover:text-white">
                  {BUSINESS.cellDisplay}
                </a>
              </li>
              <li>
                <a href={BUSINESS.emailHref} className="hover:text-white">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="pt-1 text-sm text-[#B8C1D6]">{BUSINESS.hoursPrimary}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Deep navy base band with extra bottom space on mobile for the sticky call bar */}
      <div className="border-t border-[#2D3B5E] bg-[#0F1830] pb-16 md:pb-0">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 px-6 py-4 text-xs text-[#B8C1D6] sm:flex-row sm:items-center lg:px-10">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}
          </p>
          <p>{BUSINESS.website}</p>
        </div>
      </div>
    </footer>
  );
}
