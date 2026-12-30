import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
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

const workflowStackPose = (offset, compact) => {
  const distance = Math.abs(offset);
  const horizontalTravel = compact ? 112 : 170;

  return {
    x: Math.max(-horizontalTravel * 2, Math.min(horizontalTravel * 2, offset * horizontalTravel)),
    y: Math.max(-48, Math.min(48, offset * 22)),
    z: -Math.min(distance, 2.4) * (compact ? 72 : 116),
    rotateX: Math.min(distance, 1.6) * (compact ? 2 : 4),
    rotateY: Math.max(-18, Math.min(18, -offset * (compact ? 7 : 12))),
    rotateZ: Math.max(-7, Math.min(7, -offset * (compact ? 2 : 4))),
    scale: 1 - Math.min(distance, 2.4) * (compact ? 0.075 : 0.11),
    opacity: distance <= 1 ? 1 - distance * 0.32 : Math.max(0, 0.68 - (distance - 1) * 0.52),
  };
};

const workflowOverviewPose = (index, compact, shortViewport) => {
  const topRowX = compact ? 245 : 360;
  const lowerRowX = compact ? 132 : 174;
  const scale = compact ? (shortViewport ? 0.52 : 0.62) : shortViewport ? 0.57 : 0.72;
  const rowY = shortViewport ? (compact ? 90 : 102) : compact ? 98 : 130;
  const rotationScale = compact ? 0.55 : 1;

  if (index < 3) {
    return {
      x: (index - 1) * topRowX,
      y: -rowY,
      z: index === 1 ? 18 : 0,
      rotateX: 1.5 * rotationScale,
      rotateY: (1 - index) * 4 * rotationScale,
      rotateZ: (index - 1) * 2.5 * rotationScale,
      scale,
      opacity: 0.96,
    };
  }

  return {
    x: (index === 3 ? -1 : 1) * lowerRowX,
    y: rowY,
    z: index === 4 ? 28 : 0,
    rotateX: 1.5 * rotationScale,
    rotateY: (index === 3 ? 1 : -1) * 3 * rotationScale,
    rotateZ: (index === 3 ? -1 : 1) * 2 * rotationScale,
    scale,
    opacity: 0.98,
  };
};

const workflowCardPose = (offset, index, progress, compact, shortViewport) => {
  const stacked = workflowStackPose(offset, compact);
  const overview = workflowOverviewPose(index, compact, shortViewport);
  const rawBlend = Math.max(0, Math.min(1, (progress - 0.78) / 0.22));
  const blend = rawBlend * rawBlend * (3 - 2 * rawBlend);

  return Object.fromEntries(
    Object.keys(stacked).map((key) => [key, stacked[key] + (overview[key] - stacked[key]) * blend]),
  );
};

const WorkflowSceneCard = ({ item, index, count, progress, activeIndex, compact, shortViewport }) => {
  const getPose = (value) => workflowCardPose(index - value * (count - 1), index, value, compact, shortViewport);
  const x = useTransform(progress, (value) => getPose(value).x);
  const y = useTransform(progress, (value) => getPose(value).y);
  const z = useTransform(progress, (value) => getPose(value).z);
  const rotateX = useTransform(progress, (value) => getPose(value).rotateX);
  const rotateY = useTransform(progress, (value) => getPose(value).rotateY);
  const rotateZ = useTransform(progress, (value) => getPose(value).rotateZ);
  const scale = useTransform(progress, (value) => getPose(value).scale);
  const opacity = useTransform(progress, (value) => getPose(value).opacity);
  const zIndex = useTransform(progress, (value) => 100 - Math.round(Math.abs(index - value * (count - 1)) * 10));
  const isActive = activeIndex === index;
  const isOverview = activeIndex === count - 1;
  const isNearActive = isOverview || Math.abs(activeIndex - index) <= 1;

  return (
    <motion.article
      className={`premium-product-workflow-scene-card${item.isOutcome ? ' premium-product-workflow-outcome-card' : ''}`}
      style={{ x, y, z, rotateX, rotateY, rotateZ, scale, opacity, zIndex, pointerEvents: isNearActive ? 'auto' : 'none' }}
      data-active={isActive ? 'true' : 'false'}
      data-overview={isOverview ? 'true' : 'false'}
      aria-current={isActive ? 'step' : undefined}
      aria-label={item.isOutcome ? `Outcome: ${item.title}` : `Step ${item.stepNumber}: ${item.title}`}
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
      }}
      role="listitem"
    >
      {item.isOutcome ? (
        <>
          <span className="premium-product-workflow-number">Outcome</span>
          <strong>{item.title}</strong>
          <i />
        </>
      ) : (
        <>
          <span className="premium-product-workflow-number">{item.stepNumber}</span>
          <div className="premium-product-workflow-icon"><Icon name={item.icon} /></div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </>
      )}
    </motion.article>
  );
};

const WorkflowScrollScene = ({ config, reduceMotion }) => {
  const sceneRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 700);
  const [compact, setCompact] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 1100);
  const [shortViewport, setShortViewport] = useState(() => typeof window !== 'undefined' && window.innerHeight <= 700);
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start start', 'end end'],
  });
  const cards = [
    ...config.workflow.map((item, index) => ({
      ...item,
      key: `step-${index + 1}`,
      stepNumber: String(index + 1).padStart(2, '0'),
    })),
    { key: 'outcome', title: config.outcome, isOutcome: true },
  ];
  const useStaticLayout = isMobile || reduceMotion;

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (useStaticLayout) return;
    const nextIndex = Math.min(cards.length - 1, Math.round(value * (cards.length - 1)));
    setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
  });

  useLayoutEffect(() => {
    const updateLayout = () => {
      const mobile = window.innerWidth <= 700;
      setIsMobile(mobile);
      setCompact(window.innerWidth <= 1100);
      setShortViewport(window.innerHeight <= 700);

      if (!mobile && !reduceMotion) {
        const nextIndex = Math.min(config.workflow.length, Math.round(scrollYProgress.get() * config.workflow.length));
        setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
      }
    };

    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [config.workflow.length, reduceMotion, scrollYProgress]);

  return (
    <div
      ref={sceneRef}
      className="premium-product-workflow-scroll-scene"
      data-static={useStaticLayout ? 'true' : undefined}
      role="region"
      aria-labelledby="beacon-workflow-heading"
    >
      <div className="premium-product-workflow-sticky">
        <motion.header className="premium-product-heading premium-product-workflow-scene-heading" {...reveal()}>
          <p className="premium-product-eyebrow">{config.workflowEyebrow}</p>
          <h2 id="beacon-workflow-heading">{config.workflowHeading}</h2>
        </motion.header>
        {!useStaticLayout && (
          <div className="premium-product-workflow-scene-deck" role="list" aria-label="Workflow steps">
            {cards.map((item, index) => (
              <WorkflowSceneCard
                key={item.key}
                item={item}
                index={index}
                count={cards.length}
                progress={scrollYProgress}
                activeIndex={activeIndex}
                compact={compact}
                shortViewport={shortViewport}
              />
            ))}
          </div>
        )}
        {useStaticLayout && (
          <div className="premium-product-workflow-mobile-list" role="list" aria-label="Workflow steps">
            {cards.map((item, index) => (
              <motion.article
                key={item.key}
                className={`premium-product-workflow-scene-card${item.isOutcome ? ' premium-product-workflow-outcome-card' : ''}`}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASE }}
                data-active={activeIndex === index ? 'true' : 'false'}
                aria-current={activeIndex === index ? 'step' : undefined}
                aria-label={item.isOutcome ? `Outcome: ${item.title}` : `Step ${item.stepNumber}: ${item.title}`}
                onViewportEnter={() => setActiveIndex(index)}
                onPointerMove={(event) => {
                  const bounds = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
                  event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
                }}
                role="listitem"
              >
                {item.isOutcome ? (
                  <>
                    <span className="premium-product-workflow-number">Outcome</span>
                    <strong>{item.title}</strong>
                    <i />
                  </>
                ) : (
                  <>
                    <span className="premium-product-workflow-number">{item.stepNumber}</span>
                    <div className="premium-product-workflow-icon"><Icon name={item.icon} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </>
                )}
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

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
              <img src={config.heroImage ?? config.image} alt={config.imageAlt} />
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
            {config.id === 'beacon' ? (
              <WorkflowScrollScene config={config} reduceMotion={reduceMotion} />
            ) : (
              <>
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
              </>
            )}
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
