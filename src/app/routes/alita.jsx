import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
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

const ValueIcon = ({ index }) => {
  const gradientId = `alita-value-icon-gradient-${index}`;
  return (
    <svg className={`alita-value-icon alita-value-icon-${index + 1}`} viewBox="0 0 88 88" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="13" y1="12" x2="75" y2="78" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF8A7A" />
          <stop offset="1" stopColor="#FF5A4E" />
        </linearGradient>
      </defs>
      {index === 0 && (
        <g stroke={`url(#${gradientId})`} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <g className="alita-icon-orbit">
            <path d="M66.8 24.5a29 29 0 0 1 4.1 30.2M21.2 63.5a29 29 0 0 1-4.1-30.2M22 22.8a29 29 0 0 1 27.1-7.6" />
            <path d="m65.7 18.5 1.8 7.3 7.1-2.5M18.3 69.5l-1.8-7.3-7.1 2.5M49.4 8.7l-1.8 7.1 7.2 1.5" />
          </g>
          <path d="M25 55a21 21 0 0 1 38 0" />
          <path d="M31 53h26" opacity=".45" />
          <path d="m44 50 12-12" className="alita-icon-needle" />
          <circle cx="44" cy="50" r="3" fill={`url(#${gradientId})`} stroke="none" />
          <path d="M31 46h.1M36 39h.1M52 39h.1M58 46h.1" strokeWidth="2.6" />
        </g>
      )}
      {index === 1 && (
        <g stroke={`url(#${gradientId})`} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle className="alita-icon-rings" cx="44" cy="44" r="29" opacity=".28" />
          <circle className="alita-icon-rings" cx="44" cy="44" r="21" opacity=".48" />
          <circle cx="44" cy="44" r="13" opacity=".75" />
          <path d="m37.5 44 4.4 4.4 9-9.2" strokeWidth="2.5" />
          <circle cx="44" cy="12" r="2" fill={`url(#${gradientId})`} stroke="none" />
          <circle cx="72" cy="44" r="2" fill={`url(#${gradientId})`} stroke="none" />
          <circle cx="44" cy="76" r="2" fill={`url(#${gradientId})`} stroke="none" />
          <circle cx="16" cy="44" r="2" fill={`url(#${gradientId})`} stroke="none" />
        </g>
      )}
      {index === 2 && (
        <g stroke={`url(#${gradientId})`} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle className="alita-icon-sonar" cx="44" cy="44" r="34" opacity=".2" />
          <circle className="alita-icon-sonar" cx="44" cy="44" r="27" opacity=".32" />
          <path d="M44 17.5 64 25v15.8c0 12.2-8.3 22.4-20 27.2-11.7-4.8-20-15-20-27.2V25l20-7.5Z" fill="rgb(255 90 78 / 6%)" />
          <path d="m35.5 43.5 5.7 5.7 11.6-12" strokeWidth="2.2" />
        </g>
      )}
      {index === 3 && (
        <g stroke={`url(#${gradientId})`} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <g className="alita-icon-circuits">
            <path d="M44 17V9M44 71v8M17 44H9M71 44h8M25 25l-6-6M63 63l6 6M63 25l6-6M25 63l-6 6" opacity=".75" />
            <circle cx="44" cy="8" r="2" fill={`url(#${gradientId})`} />
            <circle cx="44" cy="80" r="2" fill={`url(#${gradientId})`} />
            <circle cx="8" cy="44" r="2" fill={`url(#${gradientId})`} />
            <circle cx="80" cy="44" r="2" fill={`url(#${gradientId})`} />
            <circle cx="18" cy="18" r="2" fill={`url(#${gradientId})`} />
            <circle cx="70" cy="70" r="2" fill={`url(#${gradientId})`} />
            <circle cx="70" cy="18" r="2" fill={`url(#${gradientId})`} />
            <circle cx="18" cy="70" r="2" fill={`url(#${gradientId})`} />
          </g>
          <path d="m33 34-10 10 10 10M55 34l10 10-10 10M50 29l-12 30" strokeWidth="2.1" />
        </g>
      )}
    </svg>
  );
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
  ['01', 'AI-Authored IR', 'Convert test intent into structured intermediate representation.', 'code', 'ir'],
  ['02', 'Selector Healing', 'Repair broken selectors and keep coverage stable.', 'healing', 'healing'],
  ['03', 'SAP GUI Execution', 'Run governed testing workflows across SAP GUI.', 'sap', 'sap'],
  ['04', 'Playwright Runtime', 'Execute modern web flows with Playwright.', 'runtime', 'runtime'],
  ['05', 'Worker Fleet', 'Scale distributed execution across managed workers.', 'fleet', 'fleet'],
  ['06', 'User-Defined Scripts', 'Extend automation with custom scripts and operating logic.', 'script', 'terminal'],
  ['07', 'Zero Model Calls at Runtime', 'Execute deterministic healed IR without runtime AI inference.', 'deterministic', 'scope'],
  ['08', 'Visible Execution', 'Observe each run with clear, auditable evidence.', 'observe', 'trace'],
];

const CapabilityMicro = ({ type, reduceMotion }) => {
  const loop = (duration, delay = 0) => ({
    duration: reduceMotion ? 0 : duration,
    delay: reduceMotion ? 0 : delay,
    repeat: reduceMotion ? 0 : Infinity,
    repeatType: 'reverse',
    ease: 'easeInOut',
  });

  if (type === 'ir') {
    return (
      <div className="alita-capability-micro alita-micro-ir" aria-hidden="true">
        <svg viewBox="0 0 220 78" preserveAspectRatio="none">
          <path d="M12 12 C64 12 70 39 166 39M12 39 C65 39 86 39 166 39M12 66 C64 66 70 39 166 39" />
          <circle cx="12" cy="12" r="2" /><circle cx="12" cy="39" r="2" /><circle cx="12" cy="66" r="2" />
        </svg>
        {[0, 1, 2].map((token) => (
          <motion.i
            key={token}
            className={`alita-ir-token alita-ir-token-${token + 1}`}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={reduceMotion
              ? { opacity: 1, x: 120, y: 0 }
              : { opacity: [0, 1, 1, 0], x: [0, 48, 96, 142], y: [0, token === 0 ? 8 : token === 2 ? -8 : 0, token === 0 ? 8 : token === 2 ? -8 : 0, 0] }}
            transition={loop(2.8, token * 0.62)}
          />
        ))}
        <span className="alita-ir-badge">IR AST</span>
      </div>
    );
  }

  if (type === 'healing') {
    return (
      <div className="alita-capability-micro alita-micro-healing" aria-hidden="true">
        <span className="alita-heal-pill is-broken"><i />[#btn-v1 (broken)]</span>
        <span className="alita-heal-arrow">→</span>
        <span className="alita-heal-pill is-fixed"><i />[data-testid="submit"]<b>✓</b></span>
        {!reduceMotion && <i className="alita-heal-ripple" />}
      </div>
    );
  }

  if (type === 'sap') {
    return (
      <div className="alita-capability-micro alita-micro-sap" aria-hidden="true">
        {['VA01', 'Item 10', 'Complete'].map((step, index) => (
          <div className="alita-sap-step" key={step}>
            <span>{step}</span>
            <i><motion.b
              initial={{ scaleX: 0 }}
              animate={{ scaleX: reduceMotion ? 1 : [0, 1] }}
              transition={{ ...loop(1.05, index * 0.38), repeatDelay: reduceMotion ? 0 : 1.1 }}
            /></i>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'runtime') {
    return (
      <div className="alita-capability-micro alita-micro-runtime" aria-hidden="true">
        {[['Chromium', '142ms', 0.86], ['WebKit', '168ms', 0.68], ['Firefox', '154ms', 0.76]].map(([browser, time, fill], index) => (
          <div className="alita-runtime-row" key={browser}>
            <span>{browser}</span>
            <i><motion.b
              initial={{ scaleX: 0 }}
              animate={{ scaleX: reduceMotion ? fill : [0, fill] }}
              transition={{ duration: reduceMotion ? 0 : 1.15, delay: reduceMotion ? 0 : index * 0.16, ease: EASE }}
            /></i>
            <small>{time}</small>
          </div>
        ))}
        <div className="alita-runtime-slider"><i /><motion.b animate={reduceMotion ? { x: 0 } : { x: [0, 7, 0] }} transition={loop(2.6)} /></div>
      </div>
    );
  }

  if (type === 'fleet') {
    return (
      <div className="alita-capability-micro alita-micro-fleet" aria-hidden="true">
        <svg viewBox="0 0 180 82">
          <path d="M22 22 70 14l34 25 38-17M22 22l13 42 35-50 13 54 21-29 28 25M35 64l48 2 49-24M70 14l43 52" />
          <circle cx="22" cy="22" r="3" /><circle cx="70" cy="14" r="3" /><circle cx="104" cy="39" r="3" />
          <circle cx="142" cy="22" r="3" /><circle cx="35" cy="64" r="3" /><circle cx="83" cy="66" r="3" />
          <circle cx="132" cy="42" r="3" /><circle cx="132" cy="66" r="3" />
        </svg>
        <motion.i className="alita-mesh-pulse alita-mesh-pulse-one" animate={reduceMotion ? { opacity: 0.6 } : { x: [0, 38], y: [0, -8], opacity: [0, 1, 0] }} transition={loop(2.1)} />
        <motion.i className="alita-mesh-pulse alita-mesh-pulse-two" animate={reduceMotion ? { opacity: 0.6 } : { x: [0, 32], y: [0, 9], opacity: [0, 1, 0] }} transition={loop(2.4, 0.8)} />
        <span className="alita-fleet-badge"><i />8/8 Active</span>
      </div>
    );
  }

  if (type === 'terminal') {
    return (
      <div className="alita-capability-micro alita-micro-terminal" aria-hidden="true">
        <span className="alita-terminal-prompt">&gt;</span>
        <code>hooks.beforeStep(ctx) <i>→</i> <b>ok</b> <small>(0.4ms)</small></code>
        {!reduceMotion && <i className="alita-terminal-cursor" />}
      </div>
    );
  }

  if (type === 'scope') {
    return (
      <div className="alita-capability-micro alita-micro-scope" aria-hidden="true">
        <svg viewBox="0 0 260 70" preserveAspectRatio="none">
          <path className="alita-scope-baseline" d="M0 36H260" />
          <motion.path
            className="alita-scope-wave"
            d="M0 36h26l7-1 6-12 8 25 8-39 9 53 9-42 9 22 8-6h24l7-1 6-12 8 25 8-39 9 53 9-42 9 22 8-6h37"
            initial={{ scaleY: 1 }}
            animate={reduceMotion ? { scaleY: 0.1 } : { scaleY: [1, 0.75, 0.12] }}
            transition={{ duration: reduceMotion ? 0 : 2.8, ease: EASE }}
          />
        </svg>
        <span className="alita-scope-badge">0ms LLM <i>•</i> 100% Deterministic</span>
      </div>
    );
  }

  return (
    <div className="alita-capability-micro alita-micro-trace" aria-hidden="true">
      <div className="alita-trace-frames"><i /><i /><i /><i /></div>
      <div className="alita-trace-ticks"><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="alita-trace-track">
        <motion.span
          initial={{ scaleX: 0.18 }}
          animate={reduceMotion ? { scaleX: 0.58 } : { scaleX: [0.18, 0.84] }}
          transition={loop(3.8)}
        />
      </div>
      {!reduceMotion && (
        <motion.div className="alita-trace-badge-lane" animate={{ x: ['0%', '100%'] }} transition={loop(3.8)}>
          <span>▶ 1.2s</span>
        </motion.div>
      )}
      {reduceMotion && <span className="alita-trace-badge-static">▶ 1.2s</span>}
    </div>
  );
};

const workflow = [
  ['01', 'Author', 'Create tests from intent, descriptions or recorded flows.', 'code', 'author'],
  ['02', 'Heal', 'Resolve UI drift and prepare deterministic test coverage.', 'healing', 'heal'],
  ['03', 'Execute', 'Run governed tests across SAP GUI and Playwright.', 'runtime', 'execute'],
  ['04', 'Observe', 'Inspect evidence, failures and release confidence.', 'observe', 'observe'],
];

const WorkflowMicro = ({ type, reduceMotion }) => {
  if (type === 'author') {
    return (
      <div className="alita-workflow-micro alita-workflow-micro-author" aria-hidden="true">
        <span className="alita-intent-quote">"User clicks Checkout"</span>
        <span className="alita-intent-flow">
          {[0, 1, 2].map((dot) => (
            <motion.i
              key={dot}
              animate={reduceMotion ? { opacity: 0.8 } : { x: [0, 14, 28], opacity: [0.15, 1, 0.15] }}
              transition={{ duration: reduceMotion ? 0 : 1.5, delay: reduceMotion ? 0 : dot * 0.2, repeat: reduceMotion ? 0 : Infinity, ease: 'linear' }}
            />
          ))}
        </span>
        <span className="alita-record-pill">Record Flow <b>▶</b></span>
      </div>
    );
  }

  if (type === 'heal') {
    return (
      <div className="alita-workflow-micro alita-workflow-micro-heal" aria-hidden="true">
        <span className="alita-workflow-selector is-broken">#btn-submit (broken)</span>
        <span className="alita-workflow-heal-arrow">→</span>
        <span className="alita-workflow-selector is-healed">[data-testid="submit"]<b>✓</b></span>
        {!reduceMotion && <i className="alita-workflow-heal-ripple" />}
      </div>
    );
  }

  if (type === 'execute') {
    return (
      <div className="alita-workflow-micro alita-workflow-micro-execute" aria-hidden="true">
        {['Playwright', 'SAP GUI'].map((runner, index) => (
          <div className="alita-execution-row" key={runner}>
            <span>{runner}</span>
            <i><motion.b
              initial={{ scaleX: 0 }}
              animate={{ scaleX: reduceMotion ? 1 : [0, 1] }}
              transition={{ duration: reduceMotion ? 0 : 1.1, delay: reduceMotion ? 0 : index * 0.58, repeat: reduceMotion ? 0 : Infinity, repeatType: 'reverse', ease: EASE }}
            /></i>
            <small>{index === 0 ? '142ms' : '210ms'}</small>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="alita-workflow-micro alita-workflow-micro-observe" aria-hidden="true">
      <div className="alita-workflow-trace-frames">{[0, 1, 2, 3].map((frame) => <i key={frame}><b>✓</b></i>)}</div>
      <div className="alita-workflow-trace-ticks"><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="alita-workflow-trace-track">
        <motion.span
          initial={{ scaleX: 0.12 }}
          animate={reduceMotion ? { scaleX: 0.56 } : { scaleX: [0.12, 0.88] }}
          transition={{ duration: reduceMotion ? 0 : 3.6, repeat: reduceMotion ? 0 : Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
      </div>
      {!reduceMotion && (
        <motion.div
          className="alita-workflow-trace-badge-lane"
          animate={{ x: ['0%', '100%'] }}
          transition={{ duration: 3.6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        >
          <span>▶ 1.2s</span>
        </motion.div>
      )}
      {reduceMotion && <span className="alita-workflow-trace-badge-static">▶ 1.2s</span>}
    </div>
  );
};

const OutcomeMetric = ({ value, prefix = '', suffix = '%', label, decimals = 0, reduceMotion }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const display = useTransform(count, (current) => `${prefix}${decimals ? current.toFixed(decimals) : Math.round(current)}${suffix}`);

  useEffect(() => {
    if (!isInView) return undefined;
    if (reduceMotion) {
      count.set(value);
      return undefined;
    }
    const controls = animate(count, value, { duration: 1.35, ease: EASE });
    return () => controls.stop();
  }, [count, isInView, reduceMotion, value]);

  return (
    <div className="alita-workflow-metric" ref={ref}>
      <motion.strong>{display}</motion.strong>
      <span>{label}</span>
    </div>
  );
};

const foundation = [
  {
    title: 'Knowledge & Context',
    description: 'Organizational skills and data.',
    label: 'LAYER 01 // DATA',
    badge: '84+ Connected Sources • Real-time Sync',
  },
  {
    title: 'System Orchestration',
    description: 'Coordinates AI systems.',
    label: 'LAYER 02 // AGENTS',
    badge: 'Multi-Agent Router • Low-Latency Dispatch',
  },
  {
    title: 'Security & Governance',
    description: 'Encrypted, role-aware access.',
    label: 'LAYER 03 // POLICIES',
    badge: 'AES-256 • Role-Based Access Control',
  },
  {
    title: 'Solution Marketplace',
    description: 'Publish and manage agents.',
    label: 'LAYER 04 // PLUGINS',
    badge: 'Verified Ecosystem • Instant Deployment',
  },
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

const Value = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const gridRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const resetActiveCard = () => {
    if (!gridRef.current?.contains(document.activeElement)) setActiveIndex(1);
  };

  return (
    <section className="alita-section alita-value bg-[#0B0B0D] text-[#F5F5F7]" id="alita-value">
      <div className="alita-value-atmosphere" aria-hidden="true">
        <i className="alita-value-wave alita-value-wave-one" />
        <i className="alita-value-wave alita-value-wave-two" />
        <i className="alita-value-wave alita-value-wave-three" />
        <i className="alita-value-dust" />
      </div>
      <div className="alita-shell">
        <motion.header className="alita-heading" {...reveal()}>
          <p className="alita-eyebrow">Quality Engineering, Reimagined</p>
          <h2>Testing That Moves at the Speed of Engineering.</h2>
        </motion.header>
        <div
          className="alita-value-grid"
          ref={gridRef}
          onPointerLeave={resetActiveCard}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setActiveIndex(1);
          }}
        >
          {valueCards.map(([title, description], index) => (
            <motion.article
              key={title}
              className={`alita-value-card rounded-2xl border border-white/10 bg-[#1A1A1E]/60 backdrop-blur-xl transition-all${activeIndex === index ? ' is-active' : ''}`}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : index * 0.1, ease: EASE }}
              whileHover={reduceMotion ? undefined : { y: -6, transition: { type: 'spring', stiffness: 280, damping: 24 } }}
              onPointerEnter={() => setActiveIndex(index)}
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
                event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
              }}
              onFocus={() => setActiveIndex(index)}
              tabIndex={0}
            >
              <span className="alita-value-index">0{index + 1}</span>
              <ValueIcon index={index} />
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="alita-value-progress" aria-hidden="true"><span><i /></span></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

const Capabilities = () => {
  const [activeIndex, setActiveIndex] = useState(3);
  const gridRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const resetActiveCard = () => {
    if (!gridRef.current?.contains(document.activeElement)) setActiveIndex(3);
  };

  return (
    <section className="alita-section alita-capabilities-section bg-[#0B0B0D] text-[#F5F5F7]">
      <div className="alita-capabilities-atmosphere" aria-hidden="true">
        <i className="alita-capabilities-grid-lines" />
        <i className="alita-capabilities-glow" />
        <i className="alita-capabilities-dust" />
      </div>
      <div className="alita-shell">
        <motion.header className="alita-heading alita-heading-left alita-capabilities-heading" {...reveal()}>
          <p className="alita-eyebrow">WHAT ALITA ENABLES</p>
          <h2 className="alita-centered-heading">Intelligent Automation.<br />Reliable Execution.</h2>
        </motion.header>
        <div
          className="alita-capability-grid has-active"
          ref={gridRef}
          onPointerLeave={resetActiveCard}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setActiveIndex(3);
          }}
        >
          {capabilities.map(([number, title, description, icon, micro], index) => (
            <motion.article
              key={title}
              className={`alita-capability-card rounded-2xl border border-white/10 bg-[#121215]${activeIndex === index ? ' is-active' : ' is-muted'}`}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: reduceMotion ? 0 : 0.68,
                delay: reduceMotion ? 0 : (index % 4) * 0.07 + Math.floor(index / 4) * 0.12,
                ease: EASE,
              }}
              whileHover={reduceMotion ? undefined : { y: -4, transition: { type: 'spring', stiffness: 280, damping: 25 } }}
              onPointerEnter={() => setActiveIndex(index)}
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left - 130}px`);
                event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top - 130}px`);
              }}
              onFocus={() => setActiveIndex(index)}
              tabIndex={0}
            >
              <span className="alita-capability-spotlight" aria-hidden="true" />
              <div className="alita-card-top"><span>{number}</span><Icon name={icon} /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <CapabilityMicro type={micro} reduceMotion={Boolean(reduceMotion)} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

const AutomationWorkflow = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const gridRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const resetActiveCard = () => {
    if (!gridRef.current?.contains(document.activeElement)) setActiveIndex(null);
  };

  const trackSpotlight = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left - 120}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top - 120}px`);
  };

  return (
    <section className="alita-section alita-workflow bg-[#0B0B0D] text-[#F5F5F7]">
      <div className="alita-workflow-atmosphere" aria-hidden="true">
        <i className="alita-workflow-grid-lines" />
        <i className="alita-workflow-glow" />
      </div>
      <div className="alita-shell">
        <motion.header className="alita-heading alita-workflow-heading" {...reveal()}>
          <p className="alita-eyebrow">THE AUTOMATION WORKFLOW</p>
          <h2>From Test Intent<br />to Reliable Execution.</h2>
        </motion.header>
        <div
          className="alita-workflow-layout"
          ref={gridRef}
          onPointerLeave={resetActiveCard}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setActiveIndex(null);
          }}
        >
          {workflow.map(([number, title, description, icon, micro], index) => (
            <motion.article
              key={title}
              className={`alita-workflow-card alita-workflow-step rounded-2xl border border-white/10 bg-[#121215]${activeIndex === index ? ' is-active' : ''}`}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.68, delay: reduceMotion ? 0 : index * 0.08, ease: EASE }}
              whileHover={reduceMotion ? undefined : { y: -5, transition: { type: 'spring', stiffness: 280, damping: 25 } }}
              onPointerEnter={() => setActiveIndex(index)}
              onPointerMove={trackSpotlight}
              onFocus={() => setActiveIndex(index)}
              tabIndex={0}
            >
              <span className="alita-workflow-spotlight" aria-hidden="true" />
              <span className="alita-workflow-active-rim" aria-hidden="true" />
              <span className="alita-workflow-connector" aria-hidden="true">
                <motion.i
                  animate={reduceMotion ? { scaleX: 1, opacity: 0.3 } : { scaleX: [0, 1, 0], opacity: [0, 0.95, 0] }}
                  transition={{ duration: reduceMotion ? 0 : 2.8, delay: reduceMotion ? 0 : index * 0.44, repeat: reduceMotion ? 0 : Infinity, times: [0, 0.72, 1], ease: 'linear' }}
                />
              </span>
              <div className="alita-workflow-step-top">
                <span className="alita-workflow-number">{number}</span>
                <div className="alita-workflow-icon-ring"><Icon name={icon} /></div>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <WorkflowMicro type={micro} reduceMotion={Boolean(reduceMotion)} />
            </motion.article>
          ))}
          <motion.aside
            className="alita-workflow-card alita-workflow-outcome rounded-2xl border border-white/10 bg-[#121215]"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.68, delay: reduceMotion ? 0 : 0.36, ease: EASE }}
            whileHover={reduceMotion ? undefined : { y: -5, transition: { type: 'spring', stiffness: 280, damping: 25 } }}
            onPointerMove={trackSpotlight}
          >
            <span className="alita-workflow-spotlight" aria-hidden="true" />
            <span className="alita-workflow-outcome-rim" aria-hidden="true" />
            <i className="alita-workflow-terminal-node" aria-hidden="true" />
            <div className="alita-workflow-outcome-label">OUTCOME<i /></div>
            <strong className="alita-workflow-outcome-copy">More coverage.<br />Higher reliability.<br />Faster releases.</strong>
            <div className="alita-workflow-metrics">
              <OutcomeMetric value={40} prefix="+" label="Release Speed" reduceMotion={Boolean(reduceMotion)} />
              <OutcomeMetric value={99.9} label="Reliability" decimals={1} reduceMotion={Boolean(reduceMotion)} />
              <OutcomeMetric value={100} label="Coverage" reduceMotion={Boolean(reduceMotion)} />
            </div>
            <div className="alita-workflow-outcome-progress" aria-hidden="true">
              <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 1.1, delay: reduceMotion ? 0 : 0.55, ease: EASE }} />
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

const FoundationLayerArt = ({ index }) => {
  if (index === 0) {
    return (
      <g className="alita-foundation-network">
        <g className="alita-foundation-network-links">
          <path d="m-72-24 23-25 23 25 25-27 25 24 25-24 22 22m-143 5 24 20 24-20 25 22 25-18 25 20 20-20m-97-29v49m48-51v49m50-47v45" />
          <path className="alita-foundation-network-pulse" d="m-72-24 23-25 23 25 25-27 25 24 25-24 22 22" />
        </g>
        <g className="alita-foundation-network-nodes">
          <circle cx="-72" cy="-24" r="4" /><circle cx="-49" cy="-49" r="4" /><circle cx="-26" cy="-24" r="4" />
          <circle cx="-1" cy="-51" r="4" /><circle cx="24" cy="-27" r="4" /><circle cx="49" cy="-51" r="4" />
          <circle cx="74" cy="-29" r="4" /><circle cx="-25" cy="25" r="4" /><circle cx="49" cy="22" r="4" />
        </g>
      </g>
    );
  }
  if (index === 1) {
    return (
      <g className="alita-foundation-circuit">
        <g className="alita-foundation-circuit-paths">
          <path d="M-18-18v-25h-28v15h-32m78 10v-35h30v18h27m-75 35v27h-28V12h-32m78 5v35h30V34h27M-18-18h-14v-20m14 20h14v-20M-18 17h-14v20m14-20h14v20" />
          <path className="alita-foundation-circuit-pulse" d="M-18-18v-25h-28v15h-32m78 68v-35h30V34h27" />
        </g>
        <rect className="alita-foundation-chip" x="-18" y="-18" width="36" height="36" rx="5" />
        <path className="alita-foundation-chip-lines" d="M-10-9h20M-10-2h20M-10 5h12" />
        <circle className="alita-foundation-chip-core" cx="0" cy="0" r="2.6" />
      </g>
    );
  }
  if (index === 2) {
    return (
      <g className="alita-foundation-security">
        <path className="alita-foundation-shield" d="m-63-31 23-9 23 9v20c0 17-9 29-23 38-14-9-23-21-23-38Z" />
        <path className="alita-foundation-shield-check" d="m-52-12 9 9 16-19" />
        <rect className="alita-foundation-lock" x="-49" y="-17" width="18" height="15" rx="2" />
        <path className="alita-foundation-lock" d="M-45-17v-6a5 5 0 0 1 10 0v6" />
        <g className="alita-foundation-matrix">
          <path d="M8-29h70m-70 10h49m-49 10h64m-64 10h54m-54 10h70m-70 10h48" />
          <text x="8" y="31">0101 1010 // 09C1</text>
        </g>
        <path className="alita-foundation-scanline" d="M8-31h70" />
      </g>
    );
  }
  return (
    <g className="alita-foundation-cubes">
      {Array.from({ length: 9 }, (_, cube) => {
        const x = -24 + (cube % 3) * 18;
        const y = -24 + Math.floor(cube / 3) * 18;
        return (
          <g key={cube} transform={`translate(${x} ${y})`}>
            <g className="alita-foundation-cube">
              <rect className="alita-cube-square" x="-6" y="-6" width="12" height="12" rx="2" />
            </g>
          </g>
        );
      })}
    </g>
  );
};

const Foundation = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const enter = (delay = 0) => reduceMotion ? { initial: false } : reveal(delay);
  const layerCenters = [170, 260, 350, 440];

  return (
    <section className="alita-section alita-foundation">
      <div className="alita-foundation-atmosphere" aria-hidden="true">
        <i className="alita-foundation-grid" />
        <i className="alita-foundation-glow" />
        <i className="alita-foundation-dust" />
      </div>
      <div className="alita-shell alita-foundation-layout">
        <motion.div
          className="alita-foundation-visual"
          {...enter()}
          role="img"
          aria-label="Interactive isometric visualization of the four CouncilGPT OS foundation layers"
        >
          <svg className="alita-foundation-artwork" viewBox="0 0 540 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="alita-foundation-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#26262C" stopOpacity=".96" />
                <stop offset=".48" stopColor="#19191E" stopOpacity=".94" />
                <stop offset="1" stopColor="#101014" stopOpacity=".98" />
              </linearGradient>
              <linearGradient id="alita-foundation-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#25252B" />
                <stop offset="1" stopColor="#111115" />
              </linearGradient>
              <linearGradient id="alita-foundation-beam" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#FF5A4E" stopOpacity="0" />
                <stop offset=".5" stopColor="#FF8177" stopOpacity=".7" />
                <stop offset="1" stopColor="#FF5A4E" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="alita-foundation-core-glass" cx=".35" cy=".25" r=".8">
                <stop offset="0" stopColor="#FF8A7A" stopOpacity=".34" />
                <stop offset=".58" stopColor="#242328" stopOpacity=".96" />
                <stop offset="1" stopColor="#111115" />
              </radialGradient>
              <filter id="alita-foundation-active-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="alita-foundation-node-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            <g className="alita-foundation-beams">
              <path d="M75 170V440M465 170V440M270 238V508" />
              <circle className="alita-foundation-beam-dot alita-foundation-beam-dot-1" cx="75" cy="410" r="2.5" />
              <circle className="alita-foundation-beam-dot alita-foundation-beam-dot-2" cx="465" cy="420" r="2.5" />
              <circle className="alita-foundation-beam-dot alita-foundation-beam-dot-3" cx="270" cy="488" r="2.5" />
            </g>

            <path className="alita-foundation-core-beam" d="M270 100V170" />
            <g className="alita-foundation-layer-set">
              {foundation.map((layer, index) => {
                const center = layerCenters[index];
                const active = activeIndex === index;
                return (
                  <motion.g
                    key={layer.title}
                    className={`alita-foundation-svg-layer${active ? ' is-active' : ''}`}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    animate={{
                      y: reduceMotion ? 0 : active ? -5 : 0,
                      opacity: active ? 1 : 0.72,
                    }}
                    transition={{ duration: reduceMotion ? 0 : 0.65, ease: EASE }}
                  >
                    <g transform={`translate(270, ${center})`}>
                      <polygon className="alita-foundation-plate-shadow" points="-195,12 0,-56 195,12 0,80" />
                      <path className="alita-foundation-wall alita-foundation-wall-left" d="M-195 0 0 68v12l-195-68Z" fill="url(#alita-foundation-wall)" />
                      <path className="alita-foundation-wall alita-foundation-wall-right" d="M0 68 195 0v12L0 80Z" fill="url(#alita-foundation-wall)" />
                      <polygon className="alita-foundation-plate-face" points="0,-68 195,0 0,68 -195,0" fill="url(#alita-foundation-glass)" />
                      <polygon className="alita-foundation-plate-glow" points="0,-68 195,0 0,68 -195,0" filter="url(#alita-foundation-active-glow)" />
                      <polygon className="alita-foundation-plate-rim" points="0,-68 195,0 0,68 -195,0" />
                      <g className="alita-foundation-art-plane" transform="translate(0, 0) scale(1, 0.35) rotate(-45)">
                        <FoundationLayerArt index={index} />
                      </g>
                    </g>
                  </motion.g>
                );
              })}
            </g>

            <g className="alita-foundation-core">
              <circle className="alita-foundation-ripple alita-foundation-ripple-one" cx="270" cy="62" r="38" />
              <circle className="alita-foundation-ripple alita-foundation-ripple-two" cx="270" cy="62" r="38" />
              <circle className="alita-foundation-core-disc" cx="270" cy="62" r="31" />
              <text className="alita-foundation-core-name" x="270" y="60" textAnchor="middle">COUNCILGPT</text>
              <text className="alita-foundation-core-os" x="270" y="79" textAnchor="middle">OS</text>
            </g>
          </svg>
        </motion.div>

        <div className="alita-foundation-copy">
          <motion.header {...enter(0.08)}>
            <p className="alita-eyebrow">The Foundation</p>
            <h2>Powered by CouncilGPT OS.</h2>
            <p className="alita-foundation-lede">A governed foundation for enterprise AI.</p>
          </motion.header>
          <div className="alita-foundation-list">
            {foundation.map((layer, index) => (
              <motion.button
                key={layer.title}
                type="button"
                className={`alita-foundation-card${activeIndex === index ? ' is-active' : ''}`}
                aria-pressed={activeIndex === index}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                {...enter(0.14 + index * 0.07)}
              >
                <i className="alita-foundation-status" aria-hidden="true" />
                <span className="alita-foundation-card-copy">
                  <strong>{layer.title}</strong>
                  <span>{layer.description}</span>
                </span>
                <span className="alita-foundation-card-meta">
                  <span className="alita-foundation-layer-label">[ {layer.label} ]</span>
                  <span className="alita-foundation-badge">{layer.badge}</span>
                </span>
                <i className="alita-foundation-card-scan" aria-hidden="true"><b /></i>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const sourceTools = [
  { id: 'sap', name: 'SAP', description: 'Enterprise ERP & Workflows', icon: 'sap', flow: 'Ingest' },
  { id: 'playwright', name: 'Playwright', description: 'Modern Web Testing', icon: 'playwright', flow: 'Execute' },
  { id: 'selenium', name: 'Selenium', description: 'Browser Automation', icon: 'selenium', flow: 'Analyze' },
  { id: 'postman', name: 'Postman', description: 'API Testing & Suites', icon: 'postman', flow: 'Ingest' },
];

const deliveryTools = [
  { id: 'github-actions', name: 'GitHub Actions', description: 'CI/CD Workflows', icon: 'github', flow: 'Report' },
  { id: 'jenkins', name: 'Jenkins', description: 'Automated Pipelines', icon: 'jenkins', flow: 'Trigger' },
  { id: 'jira', name: 'Jira', description: 'Issue & Sprint Tracking', icon: 'jira', flow: 'Notify' },
  { id: 'slack', name: 'Slack', description: 'Real-time Notifications', icon: 'slack', flow: 'Notify' },
];

const IntegrationIcon = ({ name }) => {
  const paths = {
    github: <><path d="M12 3.5a8.5 8.5 0 0 0-2.7 16.56c.43.08.58-.18.58-.41v-1.6c-2.36.52-2.86-1-2.86-1-.39-.99-.95-1.25-.95-1.25-.77-.53.06-.52.06-.52.85.06 1.3.88 1.3.88.76 1.3 2 0.93 2.49.71.08-.55.3-.93.54-1.14-1.88-.21-3.85-.94-3.85-4.19 0-.93.33-1.68.88-2.27-.09-.22-.38-1.08.08-2.25 0 0 .72-.23 2.34.87a8.13 8.13 0 0 1 4.26 0c1.62-1.1 2.34-.87 2.34-.87.46 1.17.17 2.03.08 2.25.55.59.88 1.34.88 2.27 0 3.26-1.98 3.98-3.87 4.19.3.26.58.78.58 1.58v2.34c0 .23.15.5.59.41A8.5 8.5 0 0 0 12 3.5Z" /></>,
    azure: <><path d="M3.5 12c2.2-5.2 5.2-5.2 8.5 0s6.3 5.2 8.5 0M3.5 12c2.2 5.2 5.2 5.2 8.5 0s6.3-5.2 8.5 0" /></>,
    playwright: <><circle cx="12" cy="12" r="8.5" /><path d="m10 8 6 4-6 4V8Z" /></>,
    jira: <><path d="m12 3 8 9-8 9-8-9 8-9Z" /><path d="m12 8 4 4-4 4-4-4 4-4Z" /></>,
    qa: <><path d="m12 3 7 3v5c0 4.7-2.9 8.1-7 10-4.1-1.9-7-5.3-7-10V6l7-3Z" /><path d="m8.5 11.5 2.3 2.3 4.7-4.8" /></>,
    jenkins: <><path d="M5 18h14M7 15l2-7h6l2 7M9 8l1-3h4l1 3M10 12h4" /><circle cx="12" cy="5" r=".7" fill="currentColor" /></>,
    sap: <><path d="M4 5h16v14H4z" /><path d="m8 15 3-7 3 7m-5-2h4m2 2 3-7v7" /></>,
    selenium: <><path d="M18.5 7.5c-1.6-1.8-4.1-2.8-6.7-2.5-3.8.4-6.8 3.6-6.8 7.4 0 3.7 2.8 6.8 6.5 7.3 2.7.3 5.2-.8 6.8-2.8M7 10.5c1.3 1 2.7 1.4 4.2 1.3 1.5-.1 2.9-.7 4.1-1.8" /><path d="m15.5 14 2 2 3-4" /></>,
    slack: <><path d="M9 4v5m0 3v8M15 4v8m0 3v5M4 9h5m3 0h8M4 15h8m3 0h5" /><circle cx="9" cy="9" r="1.5" /><circle cx="15" cy="15" r="1.5" /></>,
    postman: <><circle cx="12" cy="12" r="9" /><path d="m8 15 7-7 2 2-7 7-2-2ZM12 11l3 3m-7 1-2 2m9-9 2-2" /></>,
  };

  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
};

const makePipelinePath = (id, flow, side, start, end, stacked) => {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const c1 = stacked
    ? { x: start.x, y: start.y + dy * 0.48 }
    : { x: start.x + dx * 0.5, y: start.y };
  const c2 = stacked
    ? { x: end.x, y: end.y - dy * 0.48 }
    : { x: end.x - dx * 0.5, y: end.y };
  const t = 0.5;
  const inverseT = 1 - t;
  const point = {
    x: inverseT ** 3 * start.x + 3 * inverseT ** 2 * t * c1.x + 3 * inverseT * t ** 2 * c2.x + t ** 3 * end.x,
    y: inverseT ** 3 * start.y + 3 * inverseT ** 2 * t * c1.y + 3 * inverseT * t ** 2 * c2.y + t ** 3 * end.y,
  };
  return {
    id: `alita-pipeline-${side}-${id}`,
    toolId: id,
    side,
    flow,
    d: `M${start.x},${start.y} C${c1.x},${c1.y} ${c2.x},${c2.y} ${end.x},${end.y}`,
    label: point,
  };
};

const Ecosystem = () => {
  const [hoverCard, setHoverCard] = useState(null);
  const [pinnedCard, setPinnedCard] = useState(null);
  const [pipeline, setPipeline] = useState({ width: 0, height: 0, paths: [] });
  const reduceMotion = useReducedMotion();
  const activeCard = hoverCard ?? pinnedCard;
  const panelRef = useRef(null);
  const hubRef = useRef(null);
  const sourceCardRefs = useRef([]);
  const deliveryCardRefs = useRef([]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel || !hubRef.current) return undefined;
    const updatePaths = () => {
      const panelRect = panel.getBoundingClientRect();
      const hubRect = hubRef.current.getBoundingClientRect();
      if (!panelRect.width || !panelRect.height || !hubRect.width || !hubRect.height) return;
      const stacked = window.matchMedia('(max-width: 820px)').matches;
      const hubCenterX = hubRect.left - panelRect.left + hubRect.width / 2;
      const hubCenterY = hubRect.top - panelRect.top + hubRect.height / 2;
      const radius = hubRect.width / 2;
      const spread = [-0.62, -0.22, 0.22, 0.62];
      const paths = [];
      const getCardPoint = (card, edge) => {
        const rect = card.getBoundingClientRect();
        return {
          x: (edge === 'right' ? rect.right : rect.left) - panelRect.left,
          y: rect.top - panelRect.top + rect.height / 2,
          top: rect.top - panelRect.top,
          bottom: rect.bottom - panelRect.top,
          centerX: rect.left - panelRect.left + rect.width / 2,
        };
      };

      sourceTools.forEach((tool, index) => {
        const card = sourceCardRefs.current[index];
        if (!card) return;
        const cardPoint = getCardPoint(card, 'right');
        const offset = spread[index] * radius;
        const hubPoint = stacked
          ? { x: hubCenterX + offset, y: hubRect.top - panelRect.top }
          : { x: hubRect.left - panelRect.left + radius - Math.sqrt(radius ** 2 - offset ** 2), y: hubCenterY + offset };
        const start = stacked ? { x: cardPoint.centerX, y: cardPoint.bottom } : { x: cardPoint.x, y: cardPoint.y };
        paths.push(makePipelinePath(tool.id, tool.flow, 'in', start, hubPoint, stacked));
      });

      deliveryTools.forEach((tool, index) => {
        const card = deliveryCardRefs.current[index];
        if (!card) return;
        const cardPoint = getCardPoint(card, 'left');
        const offset = spread[index] * radius;
        const hubPoint = stacked
          ? { x: hubCenterX + offset, y: hubRect.bottom - panelRect.top }
          : { x: hubRect.right - panelRect.left - radius + Math.sqrt(radius ** 2 - offset ** 2), y: hubCenterY + offset };
        const end = stacked ? { x: cardPoint.centerX, y: cardPoint.top } : { x: cardPoint.x, y: cardPoint.y };
        paths.push(makePipelinePath(tool.id, tool.flow, 'out', hubPoint, end, stacked));
      });
      setPipeline({ width: panelRect.width, height: panelRect.height, paths });
    };

    updatePaths();
    const observer = new ResizeObserver(updatePaths);
    observer.observe(panel);
    observer.observe(hubRef.current);
    [...sourceCardRefs.current, ...deliveryCardRefs.current].forEach((card) => card && observer.observe(card));
    window.addEventListener('resize', updatePaths);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePaths);
    };
  }, []);

  const renderToolCard = (tool, side, index) => {
    const active = activeCard === tool.id;
    const muted = activeCard !== null && !active;
    const refs = side === 'in' ? sourceCardRefs : deliveryCardRefs;
    return (
      <motion.button
        key={tool.id}
        ref={(element) => { refs.current[index] = element; }}
        type="button"
        className={`alita-pipeline-card${active ? ' is-active' : ''}${muted ? ' is-muted' : ''}`}
        initial={reduceMotion ? false : { opacity: 0, y: 9 }}
        whileInView={{ opacity: muted ? 0.46 : 1, y: 0 }}
        whileHover={reduceMotion ? undefined : { scale: 1.02 }}
        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.08 + index * 0.055, ease: EASE }}
        aria-pressed={active}
        onMouseEnter={() => setHoverCard(tool.id)}
        onMouseLeave={() => setHoverCard(null)}
        onFocus={() => setHoverCard(tool.id)}
        onBlur={() => setHoverCard(null)}
        onClick={() => setPinnedCard(tool.id)}
      >
        <span className="alita-pipeline-icon"><IntegrationIcon name={tool.icon} /></span>
        <span className="alita-pipeline-card-copy">
          <strong>{tool.name}</strong>
          <span>{tool.description}</span>
        </span>
        <span className="alita-pipeline-flow-tag">{tool.flow}</span>
      </motion.button>
    );
  };

  return (
    <section className="alita-section alita-ecosystem">
      <div className="alita-shell">
        <motion.header className="alita-heading" {...reveal()}>
          <p className="alita-eyebrow">Connected Quality Engineering</p>
          <h2>Works with the Tools You Use.</h2>
        </motion.header>
        <motion.div ref={panelRef} className="alita-ecosystem-panel alita-pipeline-panel" {...reveal(0.08)}>
          <svg className="alita-pipeline-connectors" viewBox={`0 0 ${pipeline.width || 1} ${pipeline.height || 1}`} preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="alita-pipeline-coral-gradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#FF5A4E" stopOpacity=".18" />
                <stop offset=".52" stopColor="#FF5A4E" stopOpacity=".72" />
                <stop offset="1" stopColor="#FF8A7A" stopOpacity=".42" />
              </linearGradient>
              <filter id="alita-pipeline-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <marker id="alita-pipeline-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0 0 8 4 0 8Z" fill="#ff766b" />
              </marker>
            </defs>
            {pipeline.paths.map((path, index) => {
              const active = activeCard === path.toolId;
              return (
                <g key={path.id} className={`alita-pipeline-route${active ? ' is-active' : ''}${activeCard && !active ? ' is-muted' : ''}`}>
                  <path id={path.id} className="alita-pipeline-route-line" d={path.d} markerEnd="url(#alita-pipeline-arrow)" />
                  <text className="alita-pipeline-route-label" x={path.label.x} y={path.label.y}>{path.flow}</text>
                  {!reduceMotion && (
                    <>
                      <circle className="alita-pipeline-pulse" r="2.6" filter="url(#alita-pipeline-glow)">
                        <animateMotion dur={active ? '1.8s' : '3.5s'} begin={`${index * -0.22}s`} repeatCount="indefinite" rotate="auto">
                          <mpath href={`#${path.id}`} />
                        </animateMotion>
                      </circle>
                      <circle className="alita-pipeline-pulse alita-pipeline-pulse-secondary" r="1.9" filter="url(#alita-pipeline-glow)">
                        <animateMotion dur={active ? '1.8s' : '3.5s'} begin={`${index * -0.22 - 1.4}s`} repeatCount="indefinite" rotate="auto">
                          <mpath href={`#${path.id}`} />
                        </animateMotion>
                      </circle>
                    </>
                  )}
                </g>
              );
            })}
          </svg>
          <div className="alita-pipeline-column alita-pipeline-sources">
            <h3 className="alita-pipeline-column-title">Test Sources</h3>
            <div className="alita-pipeline-card-list">{sourceTools.map((tool, index) => renderToolCard(tool, 'in', index))}</div>
          </div>
          <div className="alita-pipeline-column alita-pipeline-engine">
            <h3 className="alita-pipeline-column-title">Engine &amp; Orchestration</h3>
            <div className="alita-pipeline-hub-wrap">
              <svg className="alita-pipeline-orbits" viewBox="0 0 220 220" aria-hidden="true">
                <circle className="alita-pipeline-orbit alita-pipeline-orbit-1" cx="110" cy="110" r="76" />
                <circle className="alita-pipeline-orbit alita-pipeline-orbit-2" cx="110" cy="110" r="91" />
                <circle className="alita-pipeline-orbit alita-pipeline-orbit-3" cx="110" cy="110" r="106" />
              </svg>
              <motion.div
                ref={hubRef}
                className="alita-pipeline-core"
                animate={reduceMotion ? undefined : { scale: [1, 1.025, 1], opacity: [0.86, 1, 0.86] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
              <span>ALITA</span>
              <strong>Quality Platform</strong>
              </motion.div>
            </div>
          </div>
          <div className="alita-pipeline-column alita-pipeline-delivery">
            <h3 className="alita-pipeline-column-title">Delivery &amp; Alerts</h3>
            <div className="alita-pipeline-card-list">{deliveryTools.map((tool, index) => renderToolCard(tool, 'out', index))}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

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
