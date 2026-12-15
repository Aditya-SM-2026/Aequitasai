import React from 'react';
import { Link } from 'react-router-dom';
import { generatePath, getRouteByName } from '@app/router';
import LogoMark from './logo-mark';
import ContactModalLink from './contact-modal-link';

const productLinks = [
  { label: 'UtiliQ — agent platform', to: generatePath('product', { slug: 'utiliq' }) },
  { label: 'ALITA — test automation', to: generatePath('product', { slug: 'alita' }) },
  { label: 'LISA — legal AI', to: generatePath('product', { slug: 'lisa' }) },
];

const companyLinks = [
  { label: 'What we solve', to: '/#solutions' },
  { label: 'Clients', to: '/#clients' },
  { label: 'How we work', to: getRouteByName('pricing') },
  { label: 'Contact', to: getRouteByName('contact') },
];

const Footer = () => {
  return (
    <footer className="site-footer border-t border-border bg-canvas">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(10rem,0.7fr)_minmax(10rem,0.7fr)] md:items-start">
          <div>
            <Link to={getRouteByName('home')} className="flex items-center gap-2.5 text-ink">
              <LogoMark variant="aequitas" size={24} className="text-primary" />
              <span className="text-[15px] tracking-tight">
                {/* Aequitas <span className="text-primary">AI</span> */}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              We build production AI agent systems inside our clients&apos; own stacks — wired to
              their data, governed by their approvals, and deterministic enough to trust.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wide text-faint">Products</h3>
            <ul className="mt-4 space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-muted transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wide text-faint">Company</h3>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  {link.to === getRouteByName('contact') ? (
                    <ContactModalLink className="text-sm text-muted transition-colors hover:text-ink">
                      {link.label}
                    </ContactModalLink>
                  ) : (
                    <Link to={link.to} className="text-sm text-muted transition-colors hover:text-ink">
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

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-faint">© {new Date().getFullYear()} Aequitas AI. All rights reserved.</p>
          <div className="flex items-center gap-2 font-mono text-xs text-faint">
            <span className="signal-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
