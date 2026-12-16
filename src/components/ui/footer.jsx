import React from 'react';
import { Link } from 'react-router-dom';
import { generatePath, getRouteByName } from '@app/router';
import LogoMark from './logo-mark';
import ContactModalLink from './contact-modal-link';

const productLinks = [
  { label: 'UtiliQ — Agent Platform', to: generatePath('product', { slug: 'utiliq' }) },
  { label: 'Alita — Test Automation', to: generatePath('product', { slug: 'alita' }) },
  { label: 'Beacon — Therapy Logistics', to: '/products/beacon' },
  { label: 'LISA — Legal AI', to: generatePath('product', { slug: 'lisa' }) },
];

const companyLinks = [
  { label: 'What We Solve', to: '/#solutions' },
  { label: 'Clients', to: '/#clients' },
  { label: 'How We Work', to: getRouteByName('pricing') },
  { label: 'Contact', to: getRouteByName('contact') },
];

const SOCIAL_ICONS = [
  {
    label: 'LinkedIn',
    icon: (
      <path d="M5.2 8.3H2.1V22h3.1V8.3ZM3.65 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM22 13.5c0-4.1-2.2-6-5.1-6a4.4 4.4 0 0 0-4 2.2V8.3H9.8V22h3.1v-6.8c0-1.8.4-3.6 2.6-3.6s2.3 2.1 2.3 3.7V22H22v-8.5Z" />
    ),
  },
  {
    label: 'YouTube',
    icon: (
      <>
        <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8Z" />
        <path className="site-footer-youtube-play" d="m9.7 15.8 5.9-3.8-5.9-3.8v7.6Z" />
      </>
    ),
  },
  {
    label: 'GitHub',
    icon: (
      <path d="M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.2.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.5 2.6 3.7 1.8.1-.7.4-1.2.7-1.5-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.3.8 1 .8 2v3c0 .4.2.7.8.6A11.2 11.2 0 0 0 12 .8Z" />
    ),
  },
];

const Footer = () => {
  return (
    <footer className="site-footer border-t border-border bg-canvas">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="site-footer-top grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(10rem,0.7fr)_minmax(10rem,0.7fr)] md:items-start">
          <div className="site-footer-brand-block">
            <Link to={getRouteByName('home')} className="site-footer-brand" aria-label="Aequitas AI home">
              <LogoMark variant="aequitas" size={58} />
            </Link>
            <p className="site-footer-description">
              We build production AI agent systems inside our clients’ own stacks — wired to
              their data, governed by their approvals, and deterministic enough to trust.
            </p>
            <div className="site-footer-socials" aria-label="Social profiles">
              {SOCIAL_ICONS.map(({ label, icon }) => (
                <span key={label} className="site-footer-social" role="img" aria-label={label}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
                </span>
              ))}
            </div>
          </div>

          <div className="site-footer-link-column">
            <h3>Products</h3>
            <ul>
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer-link-column">
            <h3>Company</h3>
            <ul>
              {companyLinks.map((link) => (
                <li key={link.label}>
                  {link.to === getRouteByName('contact') ? (
                    <ContactModalLink>
                      {link.label}
                    </ContactModalLink>
                  ) : (
                    <Link to={link.to}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer-wordmark" aria-hidden="true">
          <LogoMark variant="aequitas" size={180} />
          <span>Aequitas <b>AI</b></span>
        </div>

        <div className="site-footer-bottom">
          <p>© {new Date().getFullYear()} Aequitas AI. All rights reserved.</p>
          <nav className="site-footer-legal" aria-label="Legal information">
            <span>Privacy Policy</span>
            <i aria-hidden="true" />
            <span>Terms of Use</span>
            <i aria-hidden="true" />
            <span>Security</span>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
