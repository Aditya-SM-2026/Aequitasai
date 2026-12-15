import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import productData from '@data/products.json';
import LogoMark from '@components/ui/logo-mark';
import { generatePath } from '@app/router';

const products = ['utiliq', 'alita', 'lisa'].map((id) => productData.find((product) => product.id === id));

const PRODUCT_COPY = {
  utiliq: {
    mission: 'Engineering system',
    line: 'Engineering work that actually moves.',
    description: 'UtiliQ works inside your repos, tools, and delivery process to turn scoped engineering requests into usable output.',
    signal: 'Repo-aware · Runs commands · Ships reviewable work',
  },
  alita: {
    mission: 'QA system',
    line: 'Tests that keep up with change.',
    description: 'ALITA turns described or recorded flows into reliable test coverage, then helps repair what breaks when the product changes.',
    signal: 'Flow-to-test · Deterministic runs · Human-approved repairs',
  },
  lisa: {
    mission: 'Legal system',
    line: 'Legal work grounded in the matter.',
    description: 'LISA reads matter-specific files, extracts facts, researches within scope, and drafts work product your team can review.',
    signal: 'Matter-bound · Reads case files · Drafts for review',
  },
};

const ProductsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef([]);
  const activeProduct = products[activeIndex];
  const copy = PRODUCT_COPY[activeProduct.id];

  useEffect(() => {
    const steps = stepRefs.current.filter(Boolean);
    if (!steps.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const nextIndex = Number(entry.target.dataset.productIndex);
        setActiveIndex(nextIndex);
      });
    }, {
      rootMargin: '-43% 0px -43% 0px',
      threshold: 0,
    });

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="products" className="products-orbit-section products-scroll-section border-t border-border">
      <div className="products-mission-intro products-scroll-intro mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="products-mission-copy">
          <span>Our products</span>
          <h2>Three systems in production.</h2>
          <p>Each one began as a client&apos;s real workflow.</p>
        </div>
      </div>

      <div className="products-scroll-deck">
        <div className="products-scroll-stage" aria-live="polite" aria-atomic="true">
          <div className="products-scroll-layout">
            <nav className="products-scroll-nav" aria-label="Products">
              <p className="products-scroll-eyebrow">Built for real work</p>
              <ol>
                {products.map((product, index) => (
                  <li key={product.id}>
                    <Link
                      to={generatePath('product', { slug: product.id })}
                      className={index === activeIndex ? 'is-active' : ''}
                      aria-label={`${product.name} product page`}
                      style={{ '--product-accent': `var(--color-${product.accent})` }}
                    >
                      <span className="products-scroll-number">0{index + 1}</span>
                      <span className="products-scroll-divider" aria-hidden="true">/</span>
                      <span className="products-scroll-name">{product.name}</span>
                    </Link>
                  </li>
                ))}
              </ol>
              <div className="products-scroll-hint" aria-hidden="true">
                <span className="products-scroll-hint-line" />
                <span>Scroll to explore</span>
              </div>
            </nav>

            <div
              className={`products-scroll-visual products-scroll-visual-${activeProduct.id}`}
              style={{ '--product-accent': `var(--color-${activeProduct.accent})` }}
            >
              <div className="products-visual-orbit products-visual-orbit-outer" aria-hidden="true" />
              <div className="products-visual-orbit products-visual-orbit-inner" aria-hidden="true" />
              <div className="products-visual-glow" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <Link
                  to={generatePath('product', { slug: activeProduct.id })}
                  className="products-visual-link"
                  aria-label={`${activeProduct.name} product page`}
                >
                  <motion.div
                    key={activeProduct.id}
                    className="products-visual-card"
                    initial={{ opacity: 0, y: 28, scale: 0.94, rotate: -2 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, y: -20, scale: 0.97, rotate: 1.5 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="products-visual-card-top">
                      <span className="products-visual-brand">
                        <LogoMark variant={activeProduct.id} size={19} />
                        {activeProduct.name}
                      </span>
                      <span className="products-visual-live"><i /> Live system</span>
                    </div>
                    <img src={activeProduct.image} alt={activeProduct.imageAlt} />
                    <div className="products-visual-caption">
                      <span>{copy.mission}</span>
                      <span>0{activeIndex + 1} / 03</span>
                    </div>
                  </motion.div>
                </Link>
              </AnimatePresence>
              <div className="products-visual-orbit-label" aria-hidden="true">
                <span /> AEQUITAS AI / SYSTEM {String(activeIndex + 1).padStart(2, '0')}
              </div>
            </div>

            <div className="products-scroll-detail" style={{ '--product-accent': `var(--color-${activeProduct.accent})` }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  className="products-scroll-detail-inner"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="products-scroll-counter">
                    <span>0{activeIndex + 1}</span><i />03
                  </div>
                  <p className="products-scroll-detail-label">{copy.mission}</p>
                  <h3>
                    <Link to={generatePath('product', { slug: activeProduct.id })}>
                      {activeProduct.name}
                    </Link>
                  </h3>
                  <p className="products-scroll-line">{copy.line}</p>
                  <p className="products-scroll-description">{copy.description}</p>
                  <p className="products-scroll-signal">{copy.signal}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="products-scroll-steps" aria-hidden="true">
          {products.map((product, index) => (
            <div
              key={product.id}
              id={`product-step-${product.id}`}
              ref={(element) => { stepRefs.current[index] = element; }}
              className="products-scroll-step"
              data-product-index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
