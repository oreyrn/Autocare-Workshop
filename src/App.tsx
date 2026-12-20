import { useCallback, useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { EvidenceSection } from './components/EvidenceSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Lightbox, type LightboxItem } from './components/Lightbox';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WorkshopSection } from './components/WorkshopSection';
import { NAV_LINKS, type GalleryItem, type MediaAsset } from './data/workshop';

interface LightboxState {
  items: LightboxItem[];
  index: number;
}

export function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || !('IntersectionObserver' in window)) return;

    const onScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleOpenGalleryLightbox = useCallback((items: GalleryItem[], index: number) => {
    setLightbox({ items, index });
  }, []);

  const handleInspectSingleAsset = useCallback((asset: MediaAsset) => {
    setLightbox({ items: [asset], index: 0 });
  }, []);

  const handleSelectServiceForQuote = useCallback((serviceName: string) => {
    setSelectedService(serviceName);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F6F8] text-[#111A2E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-[#F77009] focus:px-4 focus:py-2 focus:font-heading focus:text-sm focus:font-semibold focus:text-[#17233F]"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <Hero />
        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />
        <EvidenceSection onInspectAsset={handleInspectSingleAsset} />
        <WorkshopSection onInspectAsset={handleInspectSingleAsset} />
        <GallerySection onOpenLightbox={handleOpenGalleryLightbox} />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer />
      <MobileActionBar />

      {lightbox && (
        <Lightbox
          items={lightbox.items}
          index={lightbox.index}
          onChangeIndex={(nextIndex) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

export default App;
