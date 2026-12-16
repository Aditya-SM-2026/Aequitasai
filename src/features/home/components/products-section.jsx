import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LogoMark from '@components/ui/logo-mark';

const PRODUCTS = [
  {
    name: 'Alita',
    category: 'Test Automation',
    description: 'Automate testing with intelligent authoring, execution and quality management.',
    image: '/images/products/heropageImages/alita.png',
    imageAlt: 'ALITA test automation with an intelligent testing dashboard',
    href: '/products/alita',
    theme: 'alita',
    accent: '#00D878',
    glow: 'rgb(0 216 120 / 23%)',
    surface: 'linear-gradient(145deg, #062518 0%, #04170f 58%, #020a07 100%)',
  },
  {
    name: 'Beacon',
    category: 'Advanced Therapy Logistics',
    description: 'Orchestrate patient therapy from collection to infusion with intelligence.',
    image: '/images/products/heropageImages/beacon.png',
    imageAlt: 'Beacon therapy logistics with a CAR-T therapy vial and cellular illustration',
    href: '/products/beacon',
    theme: 'beacon',
    accent: '#B832FF',
    glow: 'rgb(184 50 255 / 24%)',
    surface: 'linear-gradient(145deg, #24102d 0%, #160b20 58%, #09070e 100%)',
  },
  {
    name: 'UtiliQ',
    category: 'Enterprise Engineering',
    description: 'Build, integrate and deliver with AI-assisted engineering workflows.',
    image: '/images/products/heropageImages/utiliq.png',
    imageAlt: 'UtiliQ engineering workflow with an engineer using an AI-powered system',
    href: '/products/utiliq',
    theme: 'utiliq',
    accent: '#00BFFF',
    glow: 'rgb(0 191 255 / 23%)',
    surface: 'linear-gradient(145deg, #071e31 0%, #081522 58%, #060a11 100%)',
  },
  {
    name: 'LISA',
    category: 'Legal AI Assistant',
    description: 'An AI assistant for legal professionals to review, research, organize and draft with confidence.',
    image: '/images/products/heropageImages/LISA.png',
    imageAlt: 'LISA legal AI with a digital law book and scales of justice',
    href: '/products/lisa',
    theme: 'lisa',
    accent: '#FF963F',
    glow: 'rgb(255 150 63 / 24%)',
    surface: 'linear-gradient(145deg, #2b160b 0%, #1b0e08 58%, #0c0806 100%)',
  },
];

const EASE = [0.16, 1, 0.3, 1];

const ProductMark = ({ theme }) => {
  if (theme === 'alita') {
    return <LogoMark variant={theme} size={54} />;
  }

  if (theme === 'utiliq') {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 6 6 55h52L32 6Z" />
        <circle cx="32" cy="38" r="8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="m32 7 25 13-25 13L7 20 32 7Z" />
      <path d="m7 31 25 13 25-13M7 42l25 13 25-13" />
    </svg>
  );
};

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
            style={{
              '--product-accent': product.accent,
              '--product-glow': product.glow,
              '--product-surface': product.surface,
            }}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.07, ease: EASE }}
          >
            <div className="product-showcase-ambient" aria-hidden="true" />
            <img
              className="product-showcase-image"
              src={product.image}
              alt={product.imageAlt}
              loading="lazy"
              decoding="async"
            />
            <div className="product-showcase-content">
              <div className="product-showcase-heading">
                <span className="product-showcase-mark" aria-hidden="true">
                  <ProductMark theme={product.theme} />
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
