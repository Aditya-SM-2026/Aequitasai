import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import navItems from '@data/navigation.json';
import { getRouteByName } from '@app/router';
import LogoMark from './logo-mark';
import ContactModalLink from './contact-modal-link';

const EASE = [0.16, 1, 0.3, 1];

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroCtaVisible, setHeroCtaVisible] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === getRouteByName('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isHome) {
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
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false);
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
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const menuOverlay = (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          className="site-menu-overlay fixed inset-0 z-[300] overflow-hidden"
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE }}
        >
          <div className="site-menu-topbar">
            <button type="button" className="site-menu-close" onClick={closeMenu} aria-label="Close menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </button>
            <Link to={getRouteByName('home')} onClick={closeMenu} className="site-menu-brand" aria-label="Aequitas AI home">
              <LogoMark variant="aequitas" size={23} />
              <span>Aequitas <b>AI</b></span>
            </Link>
            <span className="site-menu-topbar-spacer" aria-hidden="true" />
          </div>

          <nav className="site-menu-links" aria-label="Site navigation">
            <span className="site-menu-kicker">Explore</span>
            {navItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.38, delay: 0.06 + 0.07 * index, ease: EASE }}
              >
                <Link to={item.to} onClick={closeMenu} className="site-menu-link">
                  <span>{item.label}</span>
                  <span className="site-menu-link-index">0{index + 1}</span>
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="site-menu-footer">
            <span>Have a workflow in mind?</span>
            <ContactModalLink onClick={closeMenu} className="site-menu-contact">
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </ContactModalLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <header className={`site-header z-[200] ${isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'} ${scrolled ? 'site-header-scrolled' : 'site-header-clear'}`}>
        <nav className="site-nav mx-auto grid h-16 max-w-7xl items-center px-5 sm:px-6 lg:px-8">
          <button
            type="button"
            className="site-menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
          >
            <img
              className="site-menu-icon"
              src="/menu-alt-01-svgrepo-com.svg"
              alt=""
              aria-hidden="true"
            />
            {/* <span>Menu</span> */}
          </button>

          <Link to={getRouteByName('home')} className="site-nav-brand" aria-label="Aequitas AI home">
            <LogoMark variant="aequitas" size={25} />
            <span>Aequitas <b>AI</b></span>
          </Link>

          <div className="site-nav-action">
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
                  <ContactModalLink className="site-nav-contact">Contact us</ContactModalLink>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </header>

      {typeof document !== 'undefined' && createPortal(menuOverlay, document.body)}
    </>
  );
};

export default React.memo(Navigation);
