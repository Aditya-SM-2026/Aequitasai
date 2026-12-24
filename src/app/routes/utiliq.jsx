import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Footer, Navigation } from '@components/ui';
import AnimatedGradient from '@components/ui/animated-gradient';
import ContactModalLink from '@components/ui/contact-modal-link';
import ProductHeroVideo from '@components/ui/product-hero-video';

const EASE = [0.16, 1, 0.3, 1];

const Icon = ({ name }) => {
  const paths = {
    code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" /></>,
    network: <><circle cx="12" cy="5" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" /><path d="m11 7-5 9m7-9 5 9M7 18h10" /></>,
    rocket: <><path d="M14 5c3-3 6-3 6-3s0 3-3 6l-6 6-4-4 7-5Z" /><path d="M7 10H3l-2 4h6m5 1v4l-4 2v-6M14 5l-5 1" /></>,
    tools: <><path d="M14 7a4 4 0 0 0-5-5l3 3-3 3-3-3a4 4 0 0 0 5 5l7 7a2 2 0 0 0 3-3l-7-7Z" /></>,
    knowledge: <><circle cx="12" cy="12" r="3" /><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="m7 7 3 3m4 0 3-3m-10 10 3-3m4 0 3 3" /></>,
    shield: <><path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    test: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 15 3-3 2 2 5-6" /></>,
    share: <><circle cx="18" cy="5" r="2" /><circle cx="6" cy="12" r="2" /><circle cx="18" cy="19" r="2" /><path d="m8 11 8-5m-8 7 8 5" /></>,
    link: <><path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1" /></>,
    context: <><path d="M4 5h16v14H4zM8 9h8M8 13h5" /><circle cx="18" cy="18" r="3" /></>,
    box: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 8 9 5 9-5M3 13l9 5 9-5" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] ?? paths.code}
    </svg>
  );
};

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.24 },
  transition: { duration: 0.72, delay, ease: EASE },
});

const valueCards = [
  { icon: 'code', title: 'Accelerate Development', description: 'Plan, build, test and ship software faster with AI-assisted engineering workflows.', visual: 'code' },
  { icon: 'network', title: 'Improve Collaboration', description: 'Connect enterprise tools, organizational knowledge and engineering teams through a unified workflow.', visual: 'nodes' },
  { icon: 'rocket', title: 'Drive Innovation', description: 'Transform existing engineering systems into intelligent, reusable and scalable solutions.', visual: 'orbit' },
];

const capabilities = [
  ['01', 'Build & Deliver', 'Plan, build and ship software faster.', 'code'],
  ['02', 'Connect Enterprise Tools', 'Integrate with SAP, HANA, MuleSoft, Confluence and Jira.', 'link'],
  ['03', 'Reuse Knowledge & Skills', 'Share organizational knowledge across teams.', 'knowledge'],
  ['04', 'Manage Securely', 'Ensure governance and compliance.', 'shield'],
  ['05', 'Test Before Release', 'Validate work before shipping.', 'test'],
  ['06', 'Share Solutions', 'Publish solutions and request access.', 'share'],
];

const workflow = [
  ['01', 'Connect', 'Link enterprise tools and systems.', 'link'],
  ['02', 'Understand', 'Use organizational knowledge and skills.', 'context'],
  ['03', 'Build & Test', 'Plan, build and validate software.', 'code'],
  ['04', 'Deliver', 'Ship work across software domains.', 'rocket'],
];

const foundations = [
  ['knowledge', 'Knowledge & Context', 'Organizational skills and data.'],
  ['network', 'System Orchestration', 'Coordinates AI systems.'],
  ['shield', 'Security & Governance', 'Encrypted, role-aware access.'],
  ['box', 'Solution Marketplace', 'Publish and manage agents.'],
];

const integrations = ['QMetry', 'SAP HANA', 'MuleSoft', 'Confluence', 'Jira'];

const UtiliQHero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="utiliq-hero" id="utiliq-hero">
      <ProductHeroVideo
        src="/images/videosProducts/utiliq_pr1.mp4"
        poster="/images/products/heropageImages/utiliq.png"
        overlayClassName="utiliq-video-overlay"
      />
      <div className="utiliq-hero-grid" aria-hidden="true" />
      <div className="utiliq-hero-shell">
        <motion.div className="utiliq-hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
          <p className="utiliq-eyebrow">UtiliQ / Enterprise Engineering</p>
          <h1>
            <span>Build. Integrate.</span>
            <span>Deliver with</span>
            <span className="utiliq-gradient-text">Intelligent Engineering.</span>
          </h1>
          <p className="utiliq-hero-lede">UtiliQ brings enterprise knowledge, connected tools and AI-assisted engineering workflows into one unified platform.</p>
          <div className="utiliq-hero-actions">
            <a className="utiliq-primary-action" href="#utiliq-value">Explore UtiliQ <span aria-hidden="true">↓</span></a>
            <ContactModalLink className="utiliq-secondary-action">Talk to Our Team <span aria-hidden="true">↗</span></ContactModalLink>
          </div>
          <p className="utiliq-hero-micro">Built around your enterprise systems. Designed for real-world execution.</p>
        </motion.div>

        <motion.div className="utiliq-hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.12, ease: EASE }}>
          <div className="utiliq-hero-glow" />
          <div className="utiliq-interface utiliq-interface-top"><span>Engineering context</span><strong>Connected</strong></div>
          <div className="utiliq-interface utiliq-interface-bottom"><span>Workflow</span><strong>Build → Validate → Ship</strong></div>
          <img src="/images/products/heropageImages/utiliq.png" alt="Engineer using UtiliQ enterprise engineering systems" />
        </motion.div>
      </div>
    </section>
  );
};

const ValueProposition = () => (
  <section className="utiliq-section utiliq-value" id="utiliq-value">
    <div className="utiliq-section-shell">
      <motion.header className="utiliq-section-heading" {...reveal(0)}>
        <p className="utiliq-eyebrow">Engineering, Reimagined</p>
        <h2>Your Enterprise Systems.<br />One Intelligent Engineering Layer.</h2>
        <p>Modern engineering teams work across disconnected tools, organizational knowledge, and complex delivery workflows. UtiliQ connects these systems and helps teams build, validate, and deliver with intelligence.</p>
      </motion.header>
      <div className="utiliq-value-grid">
        {valueCards.map((card, index) => (
          <motion.article key={card.title} className={`utiliq-value-card utiliq-value-card-${card.visual}`} {...reveal(index * 0.08)}>
            <div className="utiliq-card-icon"><Icon name={card.icon} /></div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <div className={`utiliq-card-visual utiliq-card-visual-${card.visual}`} aria-hidden="true">
              {card.visual === 'code' && <><i /><i /><i /><i /></>}
              {card.visual === 'nodes' && <><b /><b /><b /><b /><b /><span /></>}
              {card.visual === 'orbit' && <><i /><i /><i /><b /></>}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const CapabilityCard = ({ capability }) => {
  const [number, title, description, icon] = capability;
  return (
    <>
      <div className="utiliq-card-deal-face">
        <div className="utiliq-capability-top"><span>{number}</span><Icon name={icon} /></div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="utiliq-capability-meter" aria-hidden="true"><i /><i /><i /></div>
      </div>
      <div className="utiliq-card-deal-tint" aria-hidden="true">
        <div className="utiliq-capability-top"><span>{number}</span><Icon name={icon} /></div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="utiliq-capability-meter" aria-hidden="true"><i /><i /><i /></div>
      </div>
    </>
  );
};

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (value) => value * value * (3 - 2 * value);

const KeyCapabilities = () => {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    if (!section || !panel) return undefined;

    const cards = [...panel.querySelectorAll('[data-utiliq-deal-card]')];
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;

    const layout = () => {
      const width = panel.clientWidth;
      const phone = width < 640;
      cards.forEach((card, index) => {
        if (phone || reducedQuery.matches) {
          card.style.transform = 'none';
          card.style.visibility = 'visible';
          card.style.opacity = '1';
          card.style.setProperty('--deal-fill', '0');
          return;
        }

        const cols = 3;
        const gap = Math.min(22, Math.max(12, width * 0.014));
        const avail = Math.min(width * 0.9, 980);
        const cardWidth = (avail - gap * (cols - 1)) / cols;
        card.style.width = `${cardWidth}px`;
        card.style.height = `${Math.min(238, cardWidth * 0.72)}px`;
        card.style.marginLeft = `${-cardWidth / 2}px`;
        card.style.marginTop = `${-Math.min(238, cardWidth * 0.72) / 2}px`;
        card.style.visibility = index === 0 ? 'visible' : 'hidden';
      });
    };

    const draw = () => {
      frame = 0;
      if (!visible) return;
      const rect = section.getBoundingClientRect();
      const viewport = panel.clientHeight;
      const progress = clamp(-rect.top / Math.max(1, rect.height - viewport));
      const phone = panel.clientWidth < 640;

      if (phone || reducedQuery.matches) {
        cards.forEach((card) => {
          card.style.transform = 'none';
          card.style.visibility = 'visible';
          card.style.opacity = '1';
          card.style.setProperty('--deal-fill', '0');
        });
        return;
      }

      const width = panel.clientWidth;
      const height = panel.clientHeight;
      const cols = 3;
      const rows = 2;
      const gap = Math.min(22, Math.max(12, width * 0.014));
      const avail = Math.min(width * 0.9, 980);
      const cardWidth = (avail - gap * (cols - 1)) / cols;
      const cardHeight = Math.min(238, cardWidth * 0.72);
      const totalWidth = cols * cardWidth + (cols - 1) * gap;
      const totalHeight = rows * cardHeight + (rows - 1) * gap;
      const start = 0.08;
      const flight = 0.34;
      const step = cards.length > 1 ? (1 - start - flight) / (cards.length - 1) : 0;

      cards.forEach((card, index) => {
        const row = Math.floor(index / cols);
        const col = index % cols;
        const gx = -totalWidth / 2 + col * (cardWidth + gap) + cardWidth / 2;
        const gy = -totalHeight / 2 + row * (cardHeight + gap) + cardHeight / 2;
        const side = col < cols / 2 ? -1 : 1;
        const t = clamp((progress - (start + index * step)) / flight);
        const e = 1 - (1 - t) ** 1.45;
        const u = 1 - e;
        const fromX = gx + side * width * 0.19;
        const fromY = height / 2 + cardHeight * 0.8;
        const viaX = gx + side * width * 0.035;
        const viaY = gy + height * 0.22;
        const x = u * u * fromX + 2 * u * e * viaX + e * e * gx;
        const y = u * u * fromY + 2 * u * e * viaY + e * e * gy;
        const z = Math.sin(Math.PI * t) * 120;
        const curl = (1 - t) ** 1.2;
        const ry = -side * 58 * curl;
        const rz = -side * 24 * curl;
        const rx = 18 * curl;
        card.style.visibility = t <= 0 ? 'hidden' : 'visible';
        card.style.opacity = t <= 0 ? '0' : '1';
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;
        const fill = smooth(clamp(t / 0.58)) * (1 - smooth(clamp((t - 0.9) / 0.3)));
        card.style.setProperty('--deal-fill', fill.toFixed(3));
        card.style.setProperty('--deal-curl', curl.toFixed(3));
      });
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    }, { rootMargin: '120px' });

    layout();
    observer.observe(section);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', layout);
    wake();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', layout);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="utiliq-section utiliq-capabilities">
      <div className="utiliq-section-shell">
        <motion.header className="utiliq-section-heading utiliq-heading-left" {...reveal(0)}>
          <p className="utiliq-eyebrow">What UtiliQ Enables</p>
          <h2 className="utiliq-centered-heading">Everything Your Engineering Workflow Needs.</h2>
          <p>End-to-end support for modern enterprise engineering.</p>
        </motion.header>
        <div className="utiliq-card-deal" aria-label="UtiliQ capabilities">
          <div ref={panelRef} className="utiliq-card-deal-panel">
            {capabilities.map((capability) => (
              <article key={capability[1]} data-utiliq-deal-card className="utiliq-card-deal-card">
                <CapabilityCard capability={capability} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const EngineeringWorkflow = () => (
  <section className="utiliq-section utiliq-workflow">
    <div className="utiliq-section-shell">
      <motion.header className="utiliq-section-heading" {...reveal(0)}>
        <p className="utiliq-eyebrow">The Engineering Workflow</p>
        <h2>From Enterprise Knowledge<br />to Confident Delivery.</h2>
        <p>From client instruction to confident outcomes through a simple, connected workflow.</p>
      </motion.header>
      <div className="utiliq-workflow-layout">
        <div className="utiliq-workflow-track" aria-label="UtiliQ engineering workflow">
          {workflow.map(([number, title, description, icon], index) => (
            <motion.article key={title} className="utiliq-workflow-step" {...reveal(index * 0.1)}>
              <span className="utiliq-workflow-number">{number}</span>
              <div className="utiliq-workflow-icon"><Icon name={icon} /></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
        <motion.aside className="utiliq-workflow-outcome" {...reveal(0.18)}>
          <span>Outcome</span>
          <strong>Faster Development.<br />Better Outcomes.<br />Smarter Engineering.</strong>
          <i />
        </motion.aside>
      </div>
    </div>
  </section>
);

const CouncilGPTFoundation = () => {
  const foundationVisualRef = useRef(null);

  useEffect(() => {
    const visual = foundationVisualRef.current;
    if (!visual) return undefined;
    const frame = window.requestAnimationFrame(() => visual.classList.add('is-open'));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="utiliq-section utiliq-foundation">
      <div className="utiliq-section-shell utiliq-foundation-layout">
        <motion.div ref={foundationVisualRef} className="utiliq-foundation-visual" {...reveal(0)} aria-label="CouncilGPT OS layered architecture">
          <div className="utiliq-foundation-core"><span>COUNCILGPT</span><strong>OS</strong></div>
          {Array.from({ length: 12 }, (_, layer) => (
            <i
              key={layer}
              className="utiliq-foundation-layer"
              style={{ '--foundation-layer': layer }}
            />
          ))}
        </motion.div>
        <motion.div className="utiliq-foundation-copy" {...reveal(0.08)}>
          <p className="utiliq-eyebrow">The Foundation</p>
          <h2>Powered by CouncilGPT OS.</h2>
          <p className="utiliq-foundation-lede">A governed foundation for enterprise AI.</p>
          <div className="utiliq-foundation-list">
            {foundations.map(([icon, title, description]) => (
              <article key={title}>
                <div><Icon name={icon} /></div>
                <p><strong>{title}</strong><span>{description}</span></p>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const EnterpriseIntegrations = () => (
  <section className="utiliq-section utiliq-integrations">
    <div className="utiliq-section-shell">
      <motion.header className="utiliq-section-heading" {...reveal(0)}>
        <p className="utiliq-eyebrow">Connected Engineering</p>
        <h2>Works Across Your Engineering Stack.</h2>
        <p>Connect the tools your teams already use.</p>
      </motion.header>
      <motion.div className="utiliq-integration-panel" {...reveal(0.08)}>
        <div className="utiliq-integration-lines" aria-hidden="true">
          {integrations.map((name, index) => <i key={name} className={`utiliq-line-${index + 1}`} />)}
        </div>
        <div className="utiliq-integration-core"><span>UTILIQ</span><strong>AI Engineering</strong></div>
        {integrations.map((name, index) => (
          <div key={name} className={`utiliq-integration-node utiliq-integration-node-${index + 1}`}>
            <span>{name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

const OutcomesSection = () => (
  <section className="utiliq-section utiliq-outcomes">
    <div className="utiliq-section-shell">
      <motion.header className="utiliq-outcomes-heading" {...reveal(0)}>
        <h2>Enterprise Engineering. Simplified.</h2>
        <p>Innovate. Automate. Scale.</p>
      </motion.header>
      <div className="utiliq-outcomes-grid">
        {[
          ['rocket', 'Faster Development', 'Accelerate engineering workflows.'],
          ['network', 'Better Collaboration', 'Connect teams, systems and organizational knowledge.'],
          ['knowledge', 'Smarter Engineering', 'Deliver reliable, intelligent engineering outcomes.'],
        ].map(([icon, title, description], index) => (
          <motion.article key={title} {...reveal(index * 0.08)}>
            <div><Icon name={icon} /></div>
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const UtiliQCTA = () => {
  const reduceMotion = useReducedMotion();
  return (
  <section className="utiliq-final-cta">
    <div className="utiliq-cta-gradient" aria-hidden="true">
      <AnimatedGradient
        config={{
          preset: 'custom',
          color1: '#0e0909',
          color2: '#ec131a',
          color3: '#d71118',
          rotation: -35,
          proportion: 30,
          scale: 0.5,
          speed: reduceMotion ? 0 : 18,
          distortion: 6,
          swirl: 55,
          swirlIterations: 8,
          softness: 100,
          offset: -200,
          shape: 'Edge',
          shapeSize: 40,
        }}
        noise={{ opacity: 0.12, scale: 1 }}
      />
    </div>
    <motion.div className="utiliq-final-cta-copy" {...reveal(0)}>
      <p className="utiliq-eyebrow">Move Engineering Forward</p>
      <h2>Build a Smarter<br />Engineering Workflow<br />with UtiliQ.</h2>
      <p>Explore intelligent engineering workflows powered by CouncilGPT OS.</p>
      <div>
        <ContactModalLink className="utiliq-primary-action">Request a Walkthrough <span aria-hidden="true">↗</span></ContactModalLink>
        <ContactModalLink className="utiliq-secondary-action">Talk to Our Team</ContactModalLink>
      </div>
    </motion.div>
  </section>
  );
};

const UtiliQPage = () => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    document.title = 'UtiliQ — Enterprise Engineering | Aequitas AI';
  }, []);

  return (
    <div className="site-utiliq-page site-product-page min-h-screen">
      <Navigation />
      <main>
        <UtiliQHero />
        <ValueProposition />
        <KeyCapabilities />
        <EngineeringWorkflow />
        <CouncilGPTFoundation />
        <EnterpriseIntegrations />
        <OutcomesSection />
        <UtiliQCTA />
      </main>
      <Footer />
    </div>
  );
};

export default UtiliQPage;
