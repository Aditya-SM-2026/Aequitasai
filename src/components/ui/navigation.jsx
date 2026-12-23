import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { getRouteByName } from '@app/router';
import LogoMark from './logo-mark';
import ContactModalLink from './contact-modal-link';

const EASE = [0.16, 1, 0.3, 1];

const PRODUCT_LINKS = [
  { label: 'UtiliQ', detail: 'Agent platform for enterprise execution', mark: 'utiliq', to: '/products/utiliq' },
  { label: 'Alita', detail: 'Intelligent test automation and quality management', mark: 'alita', to: '/products/alita' },
  { label: 'Beacon', detail: 'Advanced therapy logistics from collection to infusion', mark: 'beacon', to: '/products/beacon' },
  { label: 'LISA', detail: 'AI assistant for legal professionals', mark: 'lisa', to: '/products/lisa' },
];

const COMPANY_LINKS = [
  { label: 'Blog', detail: 'Ideas and updates', to: getRouteByName('blog') },
  { label: 'Pricing', detail: 'How we work', to: getRouteByName('pricing') },
];

const PRODUCT_NAV_ICONS = {
  utiliq: (
    <>
      <path d="m32 7 24 12-24 12L8 19 32 7Z" fill="currentColor" stroke="none" />
      <path d="m8 29 24 12 24-12v8L32 49 8 37v-8Z" fill="currentColor" opacity="0.82" stroke="none" />
      <path d="m8 42 24 12 24-12v6L32 60 8 48v-6Z" fill="currentColor" opacity="0.62" stroke="none" />
    </>
  ),
  alita: (
    <>
      <path d="m23 17-15 15 15 15M41 17l15 15-15 15M36 11l-8 42" />
    </>
  ),
  beacon: (
    <>
      <path d="M17 7c0 12 30 12 30 25S17 45 17 57M47 7c0 12-30 12-30 25s30 13 30 25" />
      <path d="M19 15h26M13 25h38M13 39h38M19 49h26" />
    </>
  ),
  lisa: (
    <>
      <path d="M32 8v42M16 17h32M22 52h20" />
      <path d="m16 19-10 20h20L16 19ZM48 19 38 39h20L48 19Z" />
      <path d="M6 39c0 5 20 5 20 0M38 39c0 5 20 5 20 0" />
    </>
  ),
};

const ProductNavIcon = ({ product }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {PRODUCT_NAV_ICONS[product]}
  </svg>
);

const DROPDOWN_INTRO = {
  products: {
    label: 'Our products',
    description: 'A suite of AI products for testing, therapy operations, engineering, and legal work.',
  },
  company: {
    label: 'Company',
    description: 'Ideas, updates, and a closer look at how we work.',
  },
};

const NavDropdown = ({ id, label, items, isOpen, onToggle, onPointerEnter, onPointerLeave, onClose }) => (
  <div
    className={`site-nav-dropdown ${isOpen ? 'is-open' : ''}`}
    onPointerEnter={(event) => {
      if (event.pointerType === 'mouse') onPointerEnter(id);
    }}
    onPointerLeave={(event) => {
      if (event.pointerType === 'mouse') onPointerLeave();
    }}
    onBlur={(event) => {
      const relatedTarget = event.relatedTarget;
      const movingToAnotherDropdown = relatedTarget instanceof Element
        && relatedTarget.closest('.site-nav-dropdown');
      if (!event.currentTarget.contains(relatedTarget) && !movingToAnotherDropdown) onPointerLeave();
    }}
  >
    <button
      type="button"
      className="site-nav-link site-nav-dropdown-trigger"
      aria-haspopup="true"
      aria-expanded={isOpen}
      aria-controls={`site-nav-dropdown-${id}`}
      onClick={(event) => onToggle(id, isOpen, event)}
    >
      {label}
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="m3.5 6 4.5 4 4.5-4" />
      </svg>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id={`site-nav-dropdown-${id}`}
          className={`site-nav-dropdown-panel site-nav-dropdown-panel-${id}`}
          role="menu"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <div className="site-nav-dropdown-intro" aria-hidden="true">
            <span>{DROPDOWN_INTRO[id].label}</span>
            <i />
            <p>{DROPDOWN_INTRO[id].description}</p>
          </div>
          <div className="site-nav-dropdown-list">
            {items.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                role="menuitem"
                className={`site-nav-dropdown-item ${item.mark ? 'has-product-mark' : ''}`}
                onClick={onClose}
              >
                {item.mark && (
                  <span className={`site-nav-dropdown-mark site-nav-dropdown-mark-${item.mark}`} aria-hidden="true">
                    <ProductNavIcon product={item.mark} />
                  </span>
                )}
                <span className="site-nav-dropdown-label">{item.label}</span>
                <small>{item.detail}</small>
                <span className="site-nav-dropdown-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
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
  const menuRef = useRef(null);
  const dropdownCloseTimer = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === getRouteByName('home');
  const isProductRoute = location.pathname.startsWith('/products/') || location.pathname.startsWith('/product/');

  const clearDropdownClose = useCallback(() => {
    if (dropdownCloseTimer.current !== null) {
      window.clearTimeout(dropdownCloseTimer.current);
      dropdownCloseTimer.current = null;
    }
  }, []);

  const openDropdownOnPointer = useCallback((id) => {
    clearDropdownClose();
    setOpenDropdown(id);
  }, [clearDropdownClose]);

  const closeDropdownAfterPointerLeave = useCallback(() => {
    clearDropdownClose();
    dropdownCloseTimer.current = window.setTimeout(() => {
      dropdownCloseTimer.current = null;
      setOpenDropdown(null);
    }, 140);
  }, [clearDropdownClose]);

  const toggleDropdown = useCallback((id, isOpen, event) => {
    const hoverPointer = event.detail > 0
      && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (hoverPointer) {
      if (!isOpen) openDropdownOnPointer(id);
      return;
    }

    clearDropdownClose();
    setOpenDropdown(isOpen ? null : id);
  }, [clearDropdownClose, openDropdownOnPointer]);

  const closeDropdown = useCallback(() => {
    clearDropdownClose();
    setOpenDropdown(null);
  }, [clearDropdownClose]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    closeDropdown();
  }, [closeDropdown, location.pathname]);

  useEffect(() => () => clearDropdownClose(), [clearDropdownClose]);

  useEffect(() => {
    if (!openDropdown) return undefined;
    const closeOnPointerDown = (event) => !navRef.current?.contains(event.target) && closeDropdown();
    const closeOnEscape = (event) => event.key === 'Escape' && closeDropdown();

    document.addEventListener('pointerdown', closeOnPointerDown);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnPointerDown);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [closeDropdown, openDropdown]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const opener = document.activeElement;
    const app = document.getElementById('app');
    const getFocusable = () => [...(menuRef.current?.querySelectorAll('a[href], button:not([disabled])') ?? [])];
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
      if (event.key !== 'Tab') return;
      const items = getFocusable();
      const first = items[0];
      const last = items[items.length - 1];
      const inside = menuRef.current?.contains(document.activeElement);
      if (event.shiftKey && (!inside || document.activeElement === first)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (!inside || document.activeElement === last)) {
        event.preventDefault();
        first?.focus();
      }
    };
    // Everything behind the overlay is unreachable while it is open.
    app?.setAttribute('inert', '');
    getFocusable()[0]?.focus();
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    window.addEventListener('keydown', onKey);
    window.__lenis?.stop?.();
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKey);
      app?.removeAttribute('inert');
      opener?.focus?.({ preventScroll: true });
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
          ref={menuRef}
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
            <Link to={getRouteByName('home')} onClick={closeMenu} className="site-menu-brand" aria-label="Aequitas AI home">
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
                    <span className={`site-menu-product-mark site-nav-dropdown-mark-${item.mark}`} aria-hidden="true">
                      <ProductNavIcon product={item.mark} />
                    </span>
                    <span className="site-menu-sublink-copy">
                      <span>{item.label}</span>
                      <small>{item.detail}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <Link to={getRouteByName('pricing')} onClick={closeMenu} className="site-menu-link">
              <span>How We Work</span><span aria-hidden="true">↗</span>
            </Link>
            <div className="site-menu-section site-menu-company">
              <span className="site-menu-section-title">Company</span>
              {COMPANY_LINKS.map((item) => (
                <Link key={item.label} to={item.to} onClick={closeMenu} className="site-menu-sublink">
                  <span className="site-menu-sublink-copy">
                    <span>{item.label}</span>
                    <small>{item.detail}</small>
                  </span>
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
      <header className={`site-header z-[200] ${isHome || isProductRoute ? 'fixed inset-x-0 top-0' : 'sticky top-0'} ${scrolled ? 'site-header-scrolled' : 'site-header-clear'}`}>
        <nav
          ref={navRef}
          className={`site-nav mx-auto grid h-16 max-w-7xl items-center px-5 sm:px-6 lg:px-8 ${openDropdown ? `site-nav-expanded site-nav-expanded-${openDropdown}` : ''}`}
          aria-label="Main navigation"
        >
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
            <svg className="site-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h10" />
            </svg>
          </button>

          <Link to={getRouteByName('home')} className="site-nav-brand" aria-label="Aequitas AI home">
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
              onToggle={toggleDropdown}
              onPointerEnter={openDropdownOnPointer}
              onPointerLeave={closeDropdownAfterPointerLeave}
              onClose={closeDropdown}
            />
            <Link className="site-nav-link" to={getRouteByName('pricing')}>How We Work</Link>
            <NavDropdown
              id="company"
              label="Company"
              items={COMPANY_LINKS}
              isOpen={openDropdown === 'company'}
              onToggle={toggleDropdown}
              onPointerEnter={openDropdownOnPointer}
              onPointerLeave={closeDropdownAfterPointerLeave}
              onClose={closeDropdown}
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
