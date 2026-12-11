import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ContactChoiceModal from '@components/ui/contact-choice-modal';
import { ContactChoiceContext } from '@components/ui/contact-choice-context';

const NAV_OFFSET = 64; // sticky header height
const CONTACT_PATH = '/contact';

/**
 * Scrolls to the `#hash` target after navigation. Without this, links like
 * `/#solutions` from another route land at the top of the page instead.
 */
const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    let raf = 0;
    // Wait a frame so the lazily-loaded route has painted its sections.
    const t = window.setTimeout(() => {
      raf = window.requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    }, 80);

    return () => {
      window.clearTimeout(t);
      window.cancelAnimationFrame(raf);
    };
  }, [pathname, hash]);

  return null;
};

const RootLayout = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  useEffect(() => {
    const handleContactClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const link = event.target.closest('a[href]');
      if (!link || link.target || link.hasAttribute('download') || link.dataset.contactModalBypass === 'true') return;

      const url = new URL(link.href, window.location.origin);
      if (url.origin !== window.location.origin || url.pathname !== CONTACT_PATH) return;

      event.preventDefault();
      setContactModalOpen(true);
    };

    document.addEventListener('click', handleContactClick, true);
    return () => document.removeEventListener('click', handleContactClick, true);
  }, []);

  useEffect(() => {
    if (!contactModalOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setContactModalOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [contactModalOpen]);

  return (
    <ContactChoiceContext.Provider value={{ openContactModal: () => setContactModalOpen(true) }}>
      <ScrollToHash />
      <Outlet />
      <ContactChoiceModal
        open={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </ContactChoiceContext.Provider>
  );
};

export default RootLayout;
