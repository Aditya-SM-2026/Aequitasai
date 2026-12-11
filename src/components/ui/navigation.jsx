import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import navItems from '@data/navigation.json';
import { getRouteByName } from '@app/router';
import LogoMark from './logo-mark';
import ContactModalLink from './contact-modal-link';

const EASE = [0.16, 1, 0.3, 1];

const NavLink = ({ to, children }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={to}
      className="relative text-sm text-muted transition-colors duration-200 hover:text-ink"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
      <motion.span
        className="absolute -bottom-1 left-0 h-px w-full bg-primary"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        style={{ originX: 0 }}
        transition={{ duration: 0.25, ease: EASE }}
      />
    </Link>
  );
};

// Product detail dropdown is hidden while product pages are disabled.

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroCtaVisible, setHeroCtaVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== getRouteByName('home')) {
      setHeroCtaVisible(false);
      return undefined;
    }

    const hero = document.getElementById('home-hero');
    if (!hero || !('IntersectionObserver' in window)) {
      setHeroCtaVisible(false);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setHeroCtaVisible(entry.isIntersecting),
      { rootMargin: '-64px 0px -45% 0px', threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    window.addEventListener('keydown', onKey);
    window.__lenis?.stop?.();
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKey);
      window.__lenis?.start?.();
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const mobileDrawer = (
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          className="md:hidden fixed inset-0 z-[300] overflow-hidden bg-canvas shadow-[0_2rem_5rem_oklch(0_0_0/0.12)]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: EASE }}
        >
          <button
            type="button"
            className="fixed right-6 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-md bg-surface/80 text-ink shadow-sm transition-colors hover:bg-surface"
            onClick={closeMobile}
            aria-label="Close menu"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <Link
            to="/#products"
            onClick={closeMobile}
            className="fixed left-1/2 z-10 inline-flex min-w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-semibold text-primary"
            style={{ top: '50dvh' }}
          >
            Aequitas
          </Link>
          <div className="flex flex-col gap-1 px-6 pt-20">
            {navItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.05 * i, ease: EASE }}
              >
                <Link to={item.to} onClick={closeMobile} className="block border-b border-border py-4 text-lg text-ink">
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </div>
          {!heroCtaVisible && (
            <ContactModalLink
              onClick={closeMobile}
              className="absolute bottom-8 left-6 right-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-ink"
            >
              Contact us
            </ContactModalLink>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <header
        className={`sticky top-0 z-[200] border-b transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'bg-canvas/85 backdrop-blur-md border-border'
            : 'bg-transparent border-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link to={getRouteByName('home')} className="flex items-center gap-2.5 font-medium text-ink">
            <LogoMark variant="aequitas" size={26} className="text-primary" />
            <span className="text-[15px] tracking-tight">
              Aequitas <span className="text-primary">AI</span>
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink to={item.to}>{item.label}</NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <AnimatePresence initial={false}>
              {!heroCtaVisible && (
                <motion.div
                  key="nav-cta"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                >
                  <ContactModalLink
                    className="inline-flex items-center justify-center rounded-md border border-primary/40 bg-primary px-4 py-2 text-sm font-medium text-primary-ink transition-colors duration-200 hover:bg-primary/90"
                  >
                    Contact us
                  </ContactModalLink>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                ) : (
                  <>
                    <path d="M4 7h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M4 12h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {typeof document !== 'undefined' && createPortal(mobileDrawer, document.body)}
    </>
  );
};

export default React.memo(Navigation);
