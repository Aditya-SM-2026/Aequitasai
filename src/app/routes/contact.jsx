import { useEffect, useLayoutEffect } from 'react';
import { Navigation, Footer } from '@components/ui';
import ContactHero from '@features/contact/components/contact-hero';

function ContactPage() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    document.title = 'Email — Aequitas AI';
  }, []);

  return (
    <div className="site-contact-page min-h-screen bg-canvas text-ink">
      <Navigation />
      <ContactHero />
      <Footer />
    </div>
  );
}

export default ContactPage;
