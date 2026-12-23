import { useEffect, useLayoutEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Footer, Navigation } from '@components/ui';
import Magnetic from '@components/ui/magnetic';
import LogoMark from '@components/ui/logo-mark';
import ProductScene from '@components/ui/product-scene';
import ContactModalLink from '@components/ui/contact-modal-link';
import { TechStack } from '@components/ui/tech-symbol';
import { getRouteByName } from '@app/router';
import products from '@data/products.json';
import details from '@data/product-details.json';

const EASE = [0.16, 1, 0.3, 1];
const ALITA_VIDEO_URL = 'https://res.cloudinary.com/doizjszpw/video/upload/v1797344238/ALITA_mp4_lylbth.mp4';

const reveal = (delay = 0, y = 24) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.24 },
  transition: { duration: 0.7, ease: EASE, delay },
});

const fade = (delay = 0) => ({ animation: `fadeUp 0.7s ${delay}s both` });

const ProductBlueprint = ({ product, detail }) => (
  <div className="product-blueprint">
    <div className="product-blueprint-top">
      <span>{detail.diagram.title}</span>
      <strong>{detail.diagram.status}</strong>
    </div>

    <div className="product-blueprint-map">
      <div className="product-blueprint-ring product-blueprint-ring-one" aria-hidden="true" />
      <div className="product-blueprint-ring product-blueprint-ring-two" aria-hidden="true" />
      <div className="product-blueprint-core" aria-label={detail.diagram.core}>
        <span className="product-blueprint-core-pulse" aria-hidden="true" />
        <LogoMark variant={product.id} size={46} />
      </div>
      {detail.diagram.nodes.map((layer, index) => (
        <span key={layer} className={`product-blueprint-node product-blueprint-node-${index}`}>
          {layer}
        </span>
      ))}
    </div>

    <div className="product-blueprint-stats">
      {detail.diagram.metrics.map((metric) => (
        <div key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </div>

    <div className="product-blueprint-flow">
      {detail.diagram.flow.map((item, index) => (
        <div key={item.label}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <div>
            <strong>{item.label}</strong>
            <p>{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProductPage = () => {
  const { slug } = useParams();
  const productSlug = slug?.toLowerCase();
  const product = products.find((p) => p.id === productSlug || p.name.toLowerCase() === productSlug);
  const detail = details[productSlug];

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [slug]);

  useEffect(() => {
    if (product) document.title = `${product.name} — Aequitas AI`;
  }, [product]);

  if (!product || !detail) return <Navigate to={getRouteByName('home')} replace />;

  const accentVar = `var(--color-${product.accent})`;

  return (
    <div className="site-product-page min-h-screen bg-canvas text-ink">
      <Navigation />

      <section className={`product-page-hero ${product.id === 'alita' ? 'has-alita-film' : ''}`} style={{ '--product-accent': accentVar }}>
        {product.id === 'alita' && (
          <>
            <video
              className="alita-hero-video"
              src={ALITA_VIDEO_URL}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={product.image}
              aria-hidden="true"
            />
            <div className="alita-hero-video-overlay" aria-hidden="true" />
          </>
        )}
        <div className="aurora" aria-hidden="true" />
        <div className="grid-veil pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-8">
          <div>
            <div className="flex items-center gap-3" style={fade(0)}>
              <span
                className="flex h-11 w-11 items-center justify-center rounded-lg border"
                style={{
                  color: accentVar,
                  borderColor: `color-mix(in oklch, ${accentVar} 40%, transparent)`,
                  background: `color-mix(in oklch, ${accentVar} 12%, transparent)`,
                }}
              >
                <LogoMark variant={product.id} size={24} />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.1em]" style={{ color: accentVar }}>
                {detail.kicker}
              </span>
            </div>

            <h1 className="mt-6 text-[2.55rem] font-semibold leading-[0.98] tracking-tight text-ink sm:text-6xl" style={{ textWrap: 'balance', ...fade(0.08) }}>
              {detail.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl" style={fade(0.16)}>
              {detail.lede}
            </p>

            <div className="mt-7 rounded-xl border border-border bg-surface/70 p-5 backdrop-blur" style={fade(0.22)}>
              <p className="text-[15px] leading-relaxed text-ink">{detail.positioning}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4" style={fade(0.3)}>
              <Magnetic>
                <ContactModalLink className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-ink glow-primary">
                  Scope {product.name} for your company
                </ContactModalLink>
              </Magnetic>
              <Link to="/#products" className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-primary">
                Back to products
              </Link>
            </div>
          </div>

          <div style={fade(0.14)}>
            <ProductBlueprint product={product} detail={detail} />
          </div>
        </div>
      </section>

      <section className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {detail.outcomes.map((outcome, index) => (
              <motion.div key={outcome.label} {...reveal(index * 0.08)} className="bg-canvas p-7">
                <div className="text-3xl font-semibold tracking-tight" style={{ color: accentVar }}>
                  {outcome.stat}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{outcome.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <motion.div {...reveal(0)}>
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Client value</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
              Built around the company's problem, not a generic demo.
            </h2>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-3">
            {detail.clientValue.map((value, index) => (
              <motion.div key={value} {...reveal(index * 0.08)} className="rounded-xl border border-border bg-surface p-6">
                <span className="font-mono text-xs" style={{ color: accentVar }}>{String(index + 1).padStart(2, '0')}</span>
                <p className="mt-5 text-[15px] leading-relaxed text-muted">{value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div {...reveal(0)} className="order-2 lg:order-1">
            <ProductScene id={product.id} accentVar={accentVar} />
          </motion.div>
          <div className="order-1 lg:order-2">
            <motion.span {...reveal(0)} className="font-mono text-xs uppercase tracking-[0.1em] text-faint">
              The problem
            </motion.span>
            <motion.h2 {...reveal(0.05)} className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
              {detail.problem.title}
            </motion.h2>
            <motion.p {...reveal(0.12)} className="mt-6 text-lg leading-relaxed text-muted">
              {detail.problem.body}
            </motion.p>
            <motion.p {...reveal(0.2)} className="mt-7 rounded-xl border-l-2 bg-surface p-5 text-[15px] font-medium leading-relaxed text-ink" style={{ borderColor: accentVar }}>
              {detail.problem.insight}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <motion.div {...reveal(0)} className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">What it does</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
              A ready system, customized around your operating reality.
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {detail.capabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                {...reveal((index % 3) * 0.08)}
                whileHover={{ y: -4, borderColor: accentVar }}
                className="rounded-xl border border-border bg-surface p-6 transition-colors"
              >
                <span className="inline-flex h-2 w-2 rounded-full" style={{ background: accentVar }} />
                <h3 className="mt-5 text-lg font-semibold text-ink">{capability.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{capability.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr]">
            <motion.div {...reveal(0)}>
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Operating loop</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
                From company context to repeatable execution.
              </h2>
            </motion.div>

            <div className="grid gap-4">
              {detail.workflow.map((step, index) => (
                <motion.div key={step.label} {...reveal(index * 0.08)} className="grid gap-5 rounded-xl border border-border bg-surface p-5 sm:grid-cols-[4rem_1fr]">
                  <span className="font-mono text-xl font-semibold" style={{ color: accentVar }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{step.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <motion.div {...reveal(0)} className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Configurable layers</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
              We shape the agent around your data, cloud, models, and workflow.
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {detail.adaptation.map((item, index) => (
              <motion.div key={item.label} {...reveal(index * 0.06)} className="bg-canvas p-6">
                <span className="font-mono text-xs uppercase tracking-[0.1em]" style={{ color: accentVar }}>
                  {item.label}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-muted">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div {...reveal(0)} className="rounded-xl border border-border bg-surface p-7">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Who it's for</span>
            <div className="mt-5 flex flex-wrap gap-2">
              {detail.audience.map((audience) => (
                <span key={audience} className="rounded-md border border-border bg-canvas px-3 py-1.5 text-sm text-muted">
                  {audience}
                </span>
              ))}
            </div>

            <p className="mt-8 mb-3 font-mono text-xs uppercase tracking-[0.1em] text-faint">Deployment pattern</p>
            <TechStack stack={detail.stack} accentVar={accentVar} />
          </motion.div>

          <motion.div {...reveal(0.1)} className="rounded-xl border border-border bg-surface p-7">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Business fit</span>
            <div className="mt-5 grid gap-5">
              {detail.interfaces.map((item) => (
                <div key={item.label} className="border-l pl-4" style={{ borderColor: `color-mix(in oklch, ${accentVar} 42%, var(--color-border))` }}>
                  <h3 className="text-base font-semibold text-ink">{item.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              ))}
            </div>

            {product.comparedTo && (
              <div className="mt-7 rounded-lg border border-border bg-canvas p-5">
                <span className="rounded border px-1.5 py-0.5 font-mono text-xs uppercase tracking-[0.1em]" style={{ color: accentVar, borderColor: `color-mix(in oklch, ${accentVar} 45%, transparent)` }}>
                  Different from {product.comparedTo}
                </span>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{product.comparison}</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <motion.div {...reveal(0)} className="mx-auto max-w-3xl px-5 text-center sm:px-6">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Deploy the right shape</span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
            Want {product.name} wrapped around your company's workflow?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            Bring the business problem, data boundaries, and operating constraints. We configure the agentic solution around them.
          </p>
          <div className="mt-8 flex justify-center">
            <Magnetic>
              <ContactModalLink className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-ink glow-primary">
                Start a deployment conversation
              </ContactModalLink>
            </Magnetic>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductPage;
