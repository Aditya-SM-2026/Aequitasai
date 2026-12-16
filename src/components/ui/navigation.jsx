import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { generatePath, getRouteByName } from '@app/router';
import LogoMark from './logo-mark';
import ContactModalLink from './contact-modal-link';

const EASE = [0.16, 1, 0.3, 1];

const PRODUCT_LINKS = [
  { label: 'UtiliQ', detail: 'Agent platform', to: generatePath('product', { slug: 'utiliq' }) },
  { label: 'Alita', detail: 'Test automation', to: generatePath('product', { slug: 'alita' }) },
  { label: 'Beacon', detail: 'Therapy logistics', to: generatePath('product', { slug: 'beacon' }) },
  { label: 'LISA', detail: 'Legal AI', to: generatePath('product', { slug: 'lisa' }) },
];

const COMPANY_LINKS = [
  { label: 'Blog', detail: 'Ideas and updates', to: getRouteByName('blog') },
  { label: 'Pricing', detail: 'How we work', to: getRouteByName('pricing') },
];

const NavDropdown = ({ id, label, items, isOpen, onToggle, onClose }) => (
  <div
    className={`site-nav-dropdown ${isOpen ? 'is-open' : ''}`}
    onMouseEnter={() => onToggle(id)}
    onMouseLeave={() => onToggle(null)}
  >
    <button
      type="button"
      className="site-nav-link site-nav-dropdown-trigger"
      aria-haspopup="true"
      aria-expanded={isOpen}
      onClick={() => onToggle(isOpen ? null : id)}
    >
      {label}
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="m3.5 6 4.5 4 4.5-4" />
      </svg>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="site-nav-dropdown-panel"
          role="menu"
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.18, ease: EASE }}
        >
          {id === 'products' && (
            <Link
              to="/#products"
              role="menuitem"
              className="site-nav-dropdown-item site-nav-dropdown-all"
              onClick={onClose}
            >
              <span>All products</span>
              <span aria-hidden="true">↗</span>
            </Link>
          )}
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              role="menuitem"
              className="site-nav-dropdown-item"
              onClick={onClose}
            >
              <span>{item.label}</span>
              <small>{item.detail}</small>
            </Link>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);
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
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!openDropdown) return undefined;
    const closeOnPointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) setOpenDropdown(null);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpenDropdown(null);
    };

    document.addEventListener('pointerdown', closeOnPointerDown);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnPointerDown);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [openDropdown]);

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

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, []);

  const menuOverlay = (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          className="site-menu-overlay fixed inset-0 z-[300]"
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
            <Link to={getRouteByName('home')} onClick={closeMenu} className="site-menu-brand" aria-label="Acquitas AI home">
              <LogoMark variant="aequitas" size={23} />
              <span>AEQUITAS AI</span>
            </Link>
            <span className="site-menu-topbar-spacer" aria-hidden="true" />
          </div>

          <nav className="site-menu-links" aria-label="Site navigation">
            <span className="site-menu-kicker">Explore</span>
            <Link to="/#solutions" onClick={closeMenu} className="site-menu-link">
              <span>What We Solve</span><span aria-hidden="true">↗</span>
            </Link>
            <div className="site-menu-section">
              <span className="site-menu-section-title">Products</span>
              <div className="site-menu-product-grid">
                {PRODUCT_LINKS.map((item) => (
                  <Link key={item.label} to={item.to} onClick={closeMenu} className="site-menu-sublink">
                    <span>{item.label}</span>
                    <small>{item.detail}</small>
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/#clients" onClick={closeMenu} className="site-menu-link">
              <span>Clients</span><span aria-hidden="true">↗</span>
            </Link>
            <Link to={getRouteByName('pricing')} onClick={closeMenu} className="site-menu-link">
              <span>How We Work</span><span aria-hidden="true">↗</span>
            </Link>
            <div className="site-menu-section site-menu-company">
              <span className="site-menu-section-title">Company</span>
              {COMPANY_LINKS.map((item) => (
                <Link key={item.label} to={item.to} onClick={closeMenu} className="site-menu-sublink">
                  <span>{item.label}</span>
                  <small>{item.detail}</small>
                </Link>
              ))}
            </div>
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
        <nav ref={navRef} className="site-nav mx-auto grid h-16 max-w-7xl items-center px-5 sm:px-6 lg:px-8" aria-label="Main navigation">
          <button
            type="button"
            className="site-menu-toggle"
            onClick={() => {
              setOpenDropdown(null);
              setMenuOpen(true);
            }}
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

          <Link to={getRouteByName('home')} className="site-nav-brand" aria-label="Acquitas AI home">
            <LogoMark variant="aequitas" size={25} />
            <span>AEQUITAS <b>AI</b></span>
          </Link>

          <div className="site-nav-links" role="group" aria-label="Primary links">
            <Link className="site-nav-link" to="/#solutions">What We Solve</Link>
            <NavDropdown
              id="products"
              label="Products"
              items={PRODUCT_LINKS}
              isOpen={openDropdown === 'products'}
              onToggle={setOpenDropdown}
              onClose={() => setOpenDropdown(null)}
            />
            <Link className="site-nav-link" to="/#clients">Clients</Link>
            <Link className="site-nav-link" to={getRouteByName('pricing')}>How We Work</Link>
            <NavDropdown
              id="company"
              label="Company"
              items={COMPANY_LINKS}
              isOpen={openDropdown === 'company'}
              onToggle={setOpenDropdown}
              onClose={() => setOpenDropdown(null)}
            />
          </div>

          <div className="site-nav-action">
            <ContactModalLink className="site-nav-contact">
              <span>Contact Us</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 15 15 5M6 5h9v9" />
              </svg>
            </ContactModalLink>
          </div>
        </nav>
      </header>

      {typeof document !== 'undefined' && createPortal(menuOverlay, document.body)}
    </>
  );
};

export default React.memo(Navigation);
