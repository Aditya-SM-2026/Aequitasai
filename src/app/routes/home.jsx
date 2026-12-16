import { useEffect } from 'react';
import { Navigation, Footer } from '@components/ui';
import HeroSection from '@features/home/components/hero-section';
import SolutionsSection from '@features/home/components/solutions-section';
import ProductsSection from '@features/home/components/products-section';
import PrinciplesSection from '@features/home/components/principles-section';
import ClientsSection from '@features/home/components/clients-section';
import FaqSection from '@features/home/components/faq-section';
import FinalCtaSection from '@features/home/components/final-cta-section';

function HomePage() {
  useEffect(() => {
    document.title = 'Aequitas AI — AI agent systems for your business';
  }, []);

  useEffect(() => {
    const root = document.querySelector('.min-h-screen:has(#home-hero)');
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let litHeading = null;
    const onPointerMove = (event) => {
      root.style.setProperty('--cursor-x', `${event.clientX}px`);
      root.style.setProperty('--cursor-y', `${event.clientY}px`);

      if (!(event.target instanceof Element)) return;
      const heading = event.target.closest('h1, h2, h3');
      if (heading !== litHeading) {
        litHeading?.classList.remove('is-pointer-lit');
        litHeading = heading;
      }
      if (!heading) return;

      const bounds = heading.getBoundingClientRect();
      heading.style.setProperty('--text-light-x', `${event.clientX - bounds.left}px`);
      heading.style.setProperty('--text-light-y', `${event.clientY - bounds.top}px`);
      heading.classList.add('is-pointer-lit');
    };

    const onPointerOut = (event) => {
      if (event.relatedTarget instanceof Node && root.contains(event.relatedTarget)) return;
      litHeading?.classList.remove('is-pointer-lit');
      litHeading = null;
    };

    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerout', onPointerOut, { passive: true });
    return () => {
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerout', onPointerOut);
      litHeading?.classList.remove('is-pointer-lit');
      root.style.removeProperty('--cursor-x');
      root.style.removeProperty('--cursor-y');
    };
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navigation />
      <HeroSection />
      <PrinciplesSection />
      <ProductsSection />
      <SolutionsSection />
      {/* <ClientsSection /> */}
      <FaqSection />
      <FinalCtaSection />
      <Footer />
    </div>
  );
}

export default HomePage;
