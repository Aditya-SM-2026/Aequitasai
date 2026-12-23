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
    code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></>,
    healing: <><path d="M12 3v18M3 12h18" /><circle cx="12" cy="12" r="8" /></>,
    sap: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 9h10M7 13h6" /></>,
    runtime: <><path d="m8 5 11 7-11 7V5Z" /><path d="M3 4v16" /></>,
    fleet: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="8.5" y="14" width="7" height="7" rx="1" /><path d="M6.5 10v4h5M17.5 10v4h-2" /></>,
    script: <><path d="M4 4h16v16H4zM8 8l3 3-3 3M13 14h3" /></>,
    deterministic: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
    observe: <><path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" /><circle cx="12" cy="12" r="2.5" /></>,
  };
  return <svg viewBox="0 0 24 24" {...common} aria-hidden="true">{shapes[name] ?? shapes.code}</svg>;
};

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.72, delay, ease: EASE },
});

const valueCards = [
  ['Faster Test Cycles', 'Move from test intent to reliable coverage in less time.'],
  ['Higher Quality', 'Catch functional drift and release defects earlier.'],
  ['Lower Release Risk', 'Protect critical flows with repeatable enterprise execution.'],
  ['Greater Automation', 'Scale coverage beyond manual maintenance and brittle scripts.'],
];

const capabilities = [
  ['01', 'AI-Authored IR', 'Convert test intent into structured intermediate representation.', 'code'],
  ['02', 'Selector Healing', 'Repair broken selectors and keep coverage stable.', 'healing'],
  ['03', 'SAP GUI Execution', 'Run governed testing workflows across SAP GUI.', 'sap'],
  ['04', 'Playwright Runtime', 'Execute modern web flows with Playwright.', 'runtime'],
  ['05', 'Worker Fleet', 'Scale distributed execution across managed workers.', 'fleet'],
  ['06', 'User-Defined Scripts', 'Extend automation with custom scripts and operating logic.', 'script'],
  ['07', 'Zero Model Calls at Runtime', 'Execute deterministic healed IR without runtime AI inference.', 'deterministic'],
  ['08', 'Visible Execution', 'Observe each run with clear, auditable evidence.', 'observe'],
];

const workflow = [
  ['01', 'Author', 'Create tests from intent, descriptions or recorded flows.', 'code'],
  ['02', 'Heal', 'Resolve UI drift and prepare deterministic test coverage.', 'healing'],
  ['03', 'Execute', 'Run governed tests across SAP GUI and Playwright.', 'runtime'],
  ['04', 'Observe', 'Inspect evidence, failures and release confidence.', 'observe'],
];

const foundation = [
  ['Knowledge & Context', 'Organizational skills and data.'],
  ['System Orchestration', 'Coordinates AI systems.'],
  ['Security & Governance', 'Encrypted, role-aware access.'],
  ['Solution Marketplace', 'Publish and manage agents.'],
];

const Hero = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section className="alita-hero">
      <ProductHeroVideo
        src="/images/videosProducts/alita_pr2.mp4"
        poster="/images/products/heropageImages/alita.png"
        overlayClassName="alita-video-overlay"
      />
      <div className="alita-grid" aria-hidden="true" />
      <div className="alita-hero-shell">
        <motion.div className="alita-hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
          <p className="alita-eyebrow">Alita / AI Test Automation</p>
          <h1><span>Automate Testing.</span><span>Eliminate Friction.</span><span className="alita-gradient-text">Ship with Confidence.</span></h1>
          <p className="alita-hero-lede">Alita brings AI-powered test authoring, execution and management into one governed quality platform.</p>
          <div className="alita-actions">
            <a className="alita-primary-action" href="#alita-value">Explore Alita <span>↓</span></a>
            <ContactModalLink className="alita-secondary-action">Request a Demo <span>↗</span></ContactModalLink>
          </div>
          <p className="alita-micro">Intelligent automation. Reliable execution. Enterprise-ready quality.</p>
        </motion.div>
        <motion.div className="alita-hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.12, ease: EASE }}>
          <div className="alita-hero-glow" />
          <div className="alita-interface alita-interface-top"><span>Coverage</span><strong>18 flows protected</strong></div>
          <div className="alita-interface alita-interface-bottom"><span>Runtime</span><strong>Deterministic execution</strong></div>
          <img src="/images/products/heropageImages/alita.png" alt="Alita AI test automation laptop interface" />
        </motion.div>
      </div>
    </section>
  );
};

const Value = () => (
  <section className="alita-section alita-value" id="alita-value">
    <div className="alita-shell">
      <motion.header className="alita-heading" {...reveal()}>
        <p className="alita-eyebrow">Quality Engineering, Reimagined</p>
        <h2>Testing That Moves<br />at the Speed of Engineering.</h2>
      </motion.header>
      <div className="alita-value-grid">
        {valueCards.map(([title, description], index) => (
          <motion.article key={title} {...reveal(index * 0.06)}>
            <span>0{index + 1}</span><h3>{title}</h3><p>{description}</p>
            <div className="alita-card-bars" aria-hidden="true"><i /><i /><i /></div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const Capabilities = () => (
  <section className="alita-section">
    <div className="alita-shell">
      <motion.header className="alita-heading alita-heading-left" {...reveal()}>
        <p className="alita-eyebrow">What Alita Enables</p>
        <h2 className="alita-centered-heading">Intelligent Automation.<br />Reliable Execution.</h2>
      </motion.header>
      <div className="alita-capability-grid">
        {capabilities.map(([number, title, description, icon], index) => (
          <motion.article key={title} {...reveal((index % 4) * 0.05)}>
            <div className="alita-card-top"><span>{number}</span><Icon name={icon} /></div>
            <h3>{title}</h3><p>{description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const AutomationWorkflow = () => (
  <section className="alita-section alita-workflow">
    <div className="alita-shell">
      <motion.header className="alita-heading" {...reveal()}>
        <p className="alita-eyebrow">The Automation Workflow</p>
        <h2>From Test Intent<br />to Reliable Execution.</h2>
      </motion.header>
      <div className="alita-workflow-layout">
        <div className="alita-workflow-track">
          {workflow.map(([number, title, description, icon], index) => (
            <motion.article key={title} {...reveal(index * 0.08)}>
              <span>{number}</span><div><Icon name={icon} /></div><h3>{title}</h3><p>{description}</p>
            </motion.article>
          ))}
        </div>
        <motion.aside {...reveal(0.16)}><span>Outcome</span><strong>More coverage.<br />Higher reliability.<br />Faster releases.</strong><i /></motion.aside>
      </div>
    </div>
  </section>
);

const Foundation = () => (
  <section className="alita-section alita-foundation">
    <div className="alita-shell alita-foundation-layout">
      <motion.div className="alita-foundation-visual" {...reveal()} aria-label="CouncilGPT OS architecture">
        <div className="alita-foundation-core"><span>COUNCILGPT</span><strong>OS</strong></div>
        {[0, 1, 2, 3].map((layer) => <i key={layer} className={`alita-foundation-layer alita-foundation-layer-${layer}`} />)}
      </motion.div>
      <motion.div className="alita-foundation-copy" {...reveal(0.08)}>
        <p className="alita-eyebrow">The Foundation</p><h2>Powered by CouncilGPT OS.</h2>
        <p className="alita-foundation-lede">A governed foundation for enterprise AI.</p>
        <div className="alita-foundation-list">
          {foundation.map(([title, description]) => <article key={title}><i /><p><strong>{title}</strong><span>{description}</span></p></article>)}
        </div>
      </motion.div>
    </div>
  </section>
);

const Ecosystem = () => (
  <section className="alita-section alita-ecosystem">
    <div className="alita-shell">
      <motion.header className="alita-heading" {...reveal()}>
        <p className="alita-eyebrow">Connected Quality Engineering</p>
        <h2>Works with the Tools You Use.</h2>
      </motion.header>
      <motion.div className="alita-ecosystem-panel" {...reveal(0.08)}>
        <div className="alita-ecosystem-core"><span>ALITA</span><strong>Quality Platform</strong></div>
        {['SAP', 'Playwright', 'Your QA Stack'].map((name, index) => <div key={name} className={`alita-ecosystem-node alita-node-${index + 1}`}>{name}</div>)}
        {[0, 1, 2].map((line) => <i key={line} className={`alita-ecosystem-line alita-ecosystem-line-${line + 1}`} />)}
      </motion.div>
    </div>
  </section>
);

const Outcomes = () => (
  <section className="alita-section alita-outcomes">
    <div className="alita-shell">
      <motion.header className="alita-outcomes-heading" {...reveal()}><h2>Enterprise Testing. Simplified.</h2><p>Innovate. Automate. Scale.</p></motion.header>
      <div className="alita-outcomes-grid">
        {[
          ['Stable & Reliable Tests', 'Protect critical flows with repeatable, self-healing coverage.'],
          ['Scalable Execution', 'Run quality operations across a managed worker fleet.'],
          ['Team Productivity', 'Free engineering teams to focus on higher-value work.'],
        ].map(([title, description], index) => (
          <motion.article key={title} {...reveal(index * 0.07)}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></motion.article>
        ))}
      </div>
    </div>
  </section>
);

const FinalCta = () => {
  const reduceMotion = useReducedMotion();
  return (
  <section className="alita-final-cta">
    <div className="product-cta-gradient" aria-hidden="true">
      <AnimatedGradient
        config={{ preset: 'custom', color1: '#020806', color2: '#d41118', color3: '#d41118', rotation: -35, proportion: 30, scale: 0.5, speed: reduceMotion ? 0 : 18, distortion: 6, swirl: 55, swirlIterations: 8, softness: 100, offset: -200, shape: 'Edge', shapeSize: 40 }}
        noise={{ opacity: 0.12, scale: 1 }}
      />
    </div>
    <motion.div {...reveal()}><p className="alita-eyebrow">Accelerate Quality with Alita</p><h2>Ship Faster. Test Smarter.<br />Release with Confidence.</h2><p>AI-powered test automation for faster, safer enterprise releases.</p><div className="alita-actions"><ContactModalLink className="alita-primary-action">Request a Demo <span>↗</span></ContactModalLink><ContactModalLink className="alita-secondary-action">Talk to Our Team</ContactModalLink></div></motion.div>
  </section>
  );
};

const AlitaPage = () => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);
  useEffect(() => { document.title = 'Alita — AI Test Automation | Aequitas AI'; }, []);

  return (
    <div className="site-alita-page site-product-page min-h-screen">
      <Navigation />
      <main><Hero /><Value /><Capabilities /><AutomationWorkflow /><Foundation /><Ecosystem /><Outcomes /><FinalCta /></main>
      <Footer />
    </div>
  );
};

export default AlitaPage;
