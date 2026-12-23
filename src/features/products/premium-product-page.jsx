import { useEffect, useLayoutEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Footer, Navigation } from '@components/ui';
import AnimatedGradient from '@components/ui/animated-gradient';
import ContactModalLink from '@components/ui/contact-modal-link';
import ProductHeroVideo from '@components/ui/product-hero-video';

const EASE = [0.16, 1, 0.3, 1];

const Icon = ({ name }) => {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const shapes = {
    flow: <><circle cx="12" cy="12" r="3" /><circle cx="4" cy="5" r="2" /><circle cx="20" cy="5" r="2" /><circle cx="5" cy="20" r="2" /><path d="m6 7 4 3m4 0 4-3m-12 11 4-3" /></>,
    shield: <><path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    document: <><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5M7 10h6M10 7v6" /></>,
    team: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="10" r="2" /><path d="M3 20c0-4 2.5-7 6-7s6 3 6 7M15 15c3 0 5 2 5 5" /></>,
  };
  return <svg viewBox="0 0 24 24" {...common} aria-hidden="true">{shapes[name] ?? shapes.flow}</svg>;
};

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.72, delay, ease: EASE },
});

const PremiumProductPage = ({ config }) => {
  const reduceMotion = useReducedMotion();
  const gradientColors = config.id === 'lisa' ? ['#0d0906', '#f14d53', '#f25a5f'] : ['#09070e', '#f3686d', '#f04147'];

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    document.title = `${config.name} — ${config.titleTag} | Aequitas AI`;
  }, [config]);

  return (
    <div className={`site-premium-product site-product-page site-${config.id}-page min-h-screen`}>
      <Navigation />
      <main>
        <section className="premium-product-hero">
          <ProductHeroVideo
            src={config.video}
            poster={config.image}
            overlayClassName={`${config.id}-video-overlay`}
          />
          <div className="premium-product-grid" aria-hidden="true" />
          <div className="premium-product-hero-shell">
            <motion.div className="premium-product-hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
              <p className="premium-product-eyebrow">{config.eyebrow}</p>
              <h1>{config.heading.map((line, index) => <span key={line} className={index === config.highlightIndex ? 'premium-product-gradient-text' : ''}>{line}</span>)}</h1>
              <p className="premium-product-hero-lede">{config.lede}</p>
              <div className="premium-product-actions">
                <a className="premium-product-primary-action" href="#premium-product-value">Explore {config.name} <span>↓</span></a>
                <ContactModalLink className="premium-product-secondary-action">{config.demoLabel} <span>↗</span></ContactModalLink>
              </div>
              <p className="premium-product-micro">{config.microcopy}</p>
            </motion.div>
            <motion.div className="premium-product-hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.12, ease: EASE }}>
              <div className="premium-product-hero-glow" />
              <div className="premium-product-interface premium-product-interface-top"><span>{config.heroPanels[0].label}</span><strong>{config.heroPanels[0].value}</strong></div>
              <div className="premium-product-interface premium-product-interface-bottom"><span>{config.heroPanels[1].label}</span><strong>{config.heroPanels[1].value}</strong></div>
              <img src={config.image} alt={config.imageAlt} />
            </motion.div>
          </div>
        </section>

        <section className="premium-product-section premium-product-value" id="premium-product-value">
          <div className="premium-product-shell">
            <motion.header className="premium-product-heading" {...reveal()}>
              <p className="premium-product-eyebrow">{config.valueEyebrow}</p>
              <h2>{config.valueHeading}</h2>
              {config.valueDescription && <p>{config.valueDescription}</p>}
            </motion.header>
            <div className="premium-product-value-grid">
              {config.values.map((item, index) => (
                <motion.article key={item.title} {...reveal(index * 0.06)}>
                  <span>0{index + 1}</span><div className="premium-product-value-icon"><Icon name={item.icon} /></div>
                  <h3>{item.title}</h3><p>{item.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="premium-product-section">
          <div className="premium-product-shell">
            <motion.header className="premium-product-heading premium-product-heading-left" {...reveal()}>
              <p className="premium-product-eyebrow">{config.capabilitiesEyebrow}</p>
              <h2 className="premium-product-centered-heading">{config.capabilitiesHeading}</h2>
            </motion.header>
            <div className="premium-product-capability-grid">
              {config.capabilities.map((item, index) => (
                <motion.article key={item.title} {...reveal((index % 3) * 0.05)}>
                  <div className="premium-product-card-top"><span>{String(index + 1).padStart(2, '0')}</span><Icon name={item.icon} /></div>
                  <h3>{item.title}</h3><p>{item.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="premium-product-section premium-product-workflow">
          <div className="premium-product-shell">
            <motion.header className="premium-product-heading" {...reveal()}>
              <p className="premium-product-eyebrow">{config.workflowEyebrow}</p>
              <h2>{config.workflowHeading}</h2>
            </motion.header>
            <div className="premium-product-workflow-layout">
              <div className="premium-product-workflow-track">
                {config.workflow.map((item, index) => (
                  <motion.article key={item.title} {...reveal(index * 0.08)}>
                    <span>{String(index + 1).padStart(2, '0')}</span><div><Icon name={item.icon} /></div><h3>{item.title}</h3><p>{item.description}</p>
                  </motion.article>
                ))}
              </div>
              <motion.aside {...reveal(0.16)}><span>Outcome</span><strong>{config.outcome}</strong><i /></motion.aside>
            </div>
          </div>
        </section>

        <section className="premium-product-section premium-product-foundation">
          <div className="premium-product-shell premium-product-foundation-layout">
            <motion.div className="premium-product-foundation-visual" {...reveal()} aria-label="CouncilGPT OS architecture">
              <div className="premium-product-foundation-core"><span>COUNCILGPT</span><strong>OS</strong></div>
              {[0, 1, 2, 3].map((layer) => <i key={layer} className={`premium-product-foundation-layer premium-product-foundation-layer-${layer}`} />)}
            </motion.div>
            <motion.div className="premium-product-foundation-copy" {...reveal(0.08)}>
              <p className="premium-product-eyebrow">The Foundation</p><h2>Powered by CouncilGPT OS.</h2><p>A governed foundation for enterprise AI.</p>
              <div className="premium-product-foundation-list">
                {[
                  ['Knowledge & Context', 'Organizational skills and data.'],
                  ['System Orchestration', 'Coordinates AI systems.'],
                  ['Security & Governance', 'Encrypted, role-aware access.'],
                  ['Solution Marketplace', 'Publish and manage agents.'],
                ].map(([title, description]) => <article key={title}><i /><p><strong>{title}</strong><span>{description}</span></p></article>)}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="premium-product-section premium-product-outcomes">
          <div className="premium-product-shell">
            <motion.header className="premium-product-outcomes-heading" {...reveal()}><h2>{config.outcomesHeading}</h2><p>{config.outcomesSubheading}</p></motion.header>
            <div className="premium-product-outcomes-grid">
              {config.outcomes.map((item, index) => (
                <motion.article key={item.title} {...reveal(index * 0.07)}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="premium-product-final-cta">
      <div className="product-cta-gradient" aria-hidden="true">
        <AnimatedGradient
          config={{ preset: 'custom', color1: gradientColors[0], color2: gradientColors[1], color3: gradientColors[2], rotation: -35, proportion: 30, scale: 0.5, speed: reduceMotion ? 0 : 18, distortion: 6, swirl: 55, swirlIterations: 8, softness: 100, offset: -200, shape: 'Edge', shapeSize: 40 }}
          noise={{ opacity: 0.12, scale: 1 }}
        />
      </div>
          <motion.div {...reveal()}><p className="premium-product-eyebrow">{config.ctaEyebrow}</p><h2>{config.ctaHeading}</h2><p>{config.ctaDescription}</p><div className="premium-product-actions"><ContactModalLink className="premium-product-primary-action">{config.ctaPrimary} <span>↗</span></ContactModalLink><ContactModalLink className="premium-product-secondary-action">Talk to Our Team</ContactModalLink></div></motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PremiumProductPage;
