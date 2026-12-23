import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LineDiagram from '@components/ui/line-diagram';
import LogoMark from '@components/ui/logo-mark';

const PRODUCTS = [
  {
    name: 'Alita',
    category: 'Test Automation',
    description: 'Automate testing with intelligent authoring, execution and quality management.',
    diagramAlt: 'ALITA loop: author a test, run it, heal it when the screen changes',
    href: '/products/alita',
    theme: 'alita',
  },
  {
    name: 'Beacon',
    category: 'Advanced Therapy Logistics',
    description: 'Orchestrate patient therapy from collection to infusion with intelligence.',
    diagramAlt: 'Beacon chain of custody: collect, manufacture, ship, infuse',
    href: '/products/beacon',
    theme: 'beacon',
  },
  {
    name: 'UtiliQ',
    category: 'Enterprise Engineering',
    description: 'Build, integrate and deliver with AI-assisted engineering workflows.',
    diagramAlt: 'UtiliQ takes a ticket into a sandbox, writes code, runs tests and returns a change',
    href: '/products/utiliq',
    theme: 'utiliq',
  },
  {
    name: 'LISA',
    category: 'Legal AI Assistant',
    description: 'An AI assistant for legal professionals to review, research, organize and draft with confidence.',
    diagramAlt: 'LISA reads the documents in a case vault and produces a draft',
    href: '/products/lisa',
    theme: 'lisa',
  },
];

const EASE = [0.16, 1, 0.3, 1];

const ProductsSection = () => (
  <section id="products" className="products-showcase-section">
    <div className="products-showcase-shell">
      <motion.header
        className="products-showcase-header"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: EASE }}
      >
        {/* <div className="products-showcase-brand" role="img" aria-label="Aequitas AI">
          <LogoMark variant="aequitas" size={34} />
          <span>Aequitas AI</span>
        </div> */}
        <p className="products-showcase-eyebrow">Our products</p>
        <h2>
          An AI Product Suite for <span>Real-World Operations</span>
        </h2>
        <p className="products-showcase-description">
          Specialized, enterprise-grade products that bring intelligence, automation, and
          execution to your domain.
        </p>
      </motion.header>

      <div className="products-showcase-grid">
        {PRODUCTS.map((product, index) => (
          <motion.article
            key={product.name}
            className={`product-showcase-card product-showcase-card-${product.theme}`}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.07, ease: EASE }}
          >
            <div className="product-showcase-art">
              <LineDiagram variant={product.theme} label={product.diagramAlt} />
            </div>
            <div className="product-showcase-content">
              <div className="product-showcase-heading">
                <span className="product-showcase-mark" aria-hidden="true">
                  <LogoMark variant={product.theme} size={44} />
                </span>
                <div>
                  <h3>{product.name}</h3>
                  <span className="product-showcase-category">{product.category}</span>
                </div>
              </div>
              <p>{product.description}</p>
              <Link className="product-showcase-link" to={product.href}>
                Explore {product.name}
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M3.5 10h12m-5-5 5 5-5 5" />
                </svg>
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ProductsSection;
