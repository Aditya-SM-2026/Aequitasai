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

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navigation />
      <HeroSection />
      <PrinciplesSection />
      <ProductsSection />
      <SolutionsSection />
      <ClientsSection />
      <FaqSection />
      <FinalCtaSection />
      <Footer />
    </div>
  );
}

export default HomePage;
