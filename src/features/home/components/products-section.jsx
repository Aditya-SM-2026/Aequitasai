import { motion } from 'framer-motion';
import products from '@data/products.json';
import LogoMark from '@components/ui/logo-mark';

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const PRODUCT_COPY = {
  utiliq: {
    orbit: 'Engineering system',
    line: 'Engineering work that actually moves.',
    signal: 'UtiliQ works inside your repos, tools, and delivery process to turn scoped engineering requests into usable output.',
    chips: ['Repo-aware', 'Runs commands', 'Uses your tools', 'Ships reviewable work'],
  },
  alita: {
    orbit: 'QA system',
    line: 'Tests that keep up with change.',
    signal: 'ALITA turns described or recorded flows into reliable test coverage, then helps repair what breaks when the product changes.',
    chips: ['Flow-to-test', 'Runs deterministically', 'Finds real failures', 'Proposes repairs'],
  },
  lisa: {
    orbit: 'Legal system',
    line: 'Legal work grounded in the matter.',
    signal: 'LISA reads matter-specific files, extracts facts, researches within scope, and drafts work product your team can review.',
    chips: ['Matter-bound', 'Reads private files', 'Extracts facts', 'Drafts for review'],
  },
};

const MISSION_LABELS = {
  utiliq: 'Engineering',
  alita: 'Test automation',
  lisa: 'Legal casework',
};

const MissionOrbitIntro = () => (
  <motion.div
    className="products-mission-intro"
    variants={fadeUp}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.35 }}
  >
    <div className="products-mission-copy">
      <span>Our products</span>
      <h2>Three systems in production.</h2>
      <p>Each one began as a client&apos;s real workflow.</p>
    </div>

    <div className="mission-orbit-map" aria-label="Aequitas product missions">
      <div className="mission-orbit-ring mission-orbit-ring-outer" aria-hidden="true" />
      <div className="mission-orbit-ring mission-orbit-ring-inner" aria-hidden="true" />
      <div className="mission-orbit-core" aria-hidden="true">
        <LogoMark variant="aequitas" size={34} />
      </div>

      {products.map((product) => (
        <a
          key={product.id}
          href={`#product-${product.id}`}
          className={`mission-orbit-node mission-orbit-node-${product.id}`}
          style={{ '--product-accent': `var(--color-${product.accent})` }}
        >
          <span className="mission-orbit-icon">
            <LogoMark variant={product.id} size={20} />
          </span>
          <strong>{product.name}</strong>
          <span>{MISSION_LABELS[product.id]}</span>
        </a>
      ))}
    </div>
  </motion.div>
);

const ScreenshotWindow = ({ id, label }) => (
  <img
    className={`product-screenshot-image product-screenshot-image-${id}`}
    src={`/images/products/${id}-background.png`}
    alt={label}
  />
);

const UtiliqScene = () => (
  <div className="product-live-scene product-live-utiliq" aria-hidden="true">
    <ScreenshotWindow id="utiliq" label="UtiliQ project workspace" />
  </div>
);

const AlitaScene = () => (
  <div className="product-live-scene product-live-alita" aria-hidden="true">
    <ScreenshotWindow id="alita" label="ALITA test automation overview" />
  </div>
);

const LisaScene = () => (
  <div className="product-live-scene product-live-lisa" aria-hidden="true">
    <ScreenshotWindow id="lisa" label="LISA matter workspace" />
  </div>
);

const ProductPanel = ({ product, index }) => {
  const accentVar = `var(--color-${product.accent})`;
  const copy = PRODUCT_COPY[product.id];
  const Scene = product.id === 'alita' ? AlitaScene : product.id === 'utiliq' ? UtiliqScene : LisaScene;

  return (
    <motion.article
      id={`product-${product.id}`}
      className={`product-story-panel product-story-${product.id}`}
      style={{ '--product-accent': accentVar }}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.22 }}
      transition={{ delay: index * 0.05 }}
    >
      <Scene runData={product.console} />

      {/* Product detail pages are hidden for now, so the explore CTA is disabled. */}

      <div className="product-story-meta">
        <div className="product-story-kicker">
          <span />
          {copy.orbit}
        </div>

        <div className="product-story-title">
          <span className="product-story-icon">
            <LogoMark variant={product.id} size={22} />
          </span>
          <h3>{product.name}</h3>
        </div>
      </div>

      <div className="product-story-copy">
        <p className="product-story-line">{copy.line}</p>
        <p className="product-story-signal">{copy.signal}</p>

        <div className="product-story-chips">
          {copy.chips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

const ProductsSection = () => {
  return (
    <section id="products" className="products-orbit-section border-t border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <MissionOrbitIntro />

        <div className="product-story-list">
          {products.map((product, index) => (
            <ProductPanel key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
