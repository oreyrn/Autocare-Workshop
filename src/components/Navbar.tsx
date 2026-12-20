import { useEffect, useState } from 'react';
import { MapPin, Menu, Phone, X } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/workshop';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`on-navy sticky top-0 z-40 border-b border-[#2D3B5E] bg-[#17233F] transition-[height] duration-200 ease-out ${
          scrolled ? 'h-16' : 'h-16 md:h-20'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-10">
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap py-1"
            aria-label={`${BUSINESS.name} — Home`}
          >
            <img
              src={BUSINESS.logoSrc}
              alt={BUSINESS.name}
              width={4134}
              height={1181}
              referrerPolicy="no-referrer"
              className={`w-auto object-contain transition-[height] duration-200 ${
                scrolled ? 'h-10 md:h-11' : 'h-11 md:h-14'
              }`}
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-1 font-heading text-[15px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#E3E8F2] hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-1 h-[3px] bg-[#F77009] transition-transform duration-150 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center md:flex">
            <a
              href={BUSINESS.telHref}
              className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-[4px] bg-[#F77009] px-5 font-heading text-[15px] font-semibold tracking-[0.02em] text-[#17233F] tabular-nums transition-colors duration-150 hover:bg-[#DB5F00] active:translate-y-px"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS.telDisplay}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] text-white transition-colors hover:bg-[#0F1830] md:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="on-navy fixed inset-0 z-50 flex flex-col justify-between bg-[#17233F] px-6 py-5 md:hidden"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#2D3B5E] pb-4">
              <img
                src={BUSINESS.logoSrc}
                alt={BUSINESS.name}
                width={4134}
                height={1181}
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-12 w-12 items-center justify-center rounded-[4px] text-white hover:bg-[#0F1830]"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="mt-8 flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-[#2D3B5E] py-5 font-heading text-2xl font-semibold text-white transition-colors hover:text-[#F77009]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 border-t border-[#2D3B5E] pt-5">
            <a
              href={BUSINESS.telHref}
              onClick={() => setMenuOpen(false)}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#F77009] px-6 font-heading text-base font-semibold text-[#17233F] tabular-nums hover:bg-[#DB5F00]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {BUSINESS.telDisplay}</span>
            </a>
            <a
              href={BUSINESS.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-[4px] border-2 border-white px-6 font-heading text-base font-semibold text-white hover:bg-white hover:text-[#17233F]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
            <p className="pt-1 text-center text-sm text-[#B8C1D6]">
              {BUSINESS.address} · {BUSINESS.hoursPrimary}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
