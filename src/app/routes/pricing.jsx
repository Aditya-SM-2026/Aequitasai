import { useEffect, useLayoutEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navigation, Footer } from '@components/ui';
import LogoMark from '@components/ui/logo-mark';
import Reveal from '@components/ui/reveal';
import ContactModalLink from '@components/ui/contact-modal-link';
import products from '@data/products.json';
import { generatePath } from '@app/router';
import './pricing-flow.css';
import './pricing-engagement.css';

const FLOW_STEPS = [
  {
    step: '01',
    label: 'Scope',
    detail: 'Map the workflow, systems, data, and approvals.',
    output: 'Problem brief',
    image: '/images/flow/scope.png',
    imageAlt: 'Workflow discovery and process mapping illustration',
  },
  {
    step: '02',
    label: 'Design',
    detail: 'Choose the agent boundary, model layer, and review points.',
    output: 'System plan',
    image: '/images/flow/design.png',
    imageAlt: 'Layered system architecture illustration',
  },
  {
    step: '03',
    label: 'Build',
    detail: 'Wire the agent to real tools, data, and work queues.',
    output: 'Working system',
    image: '/images/flow/build.png',
    imageAlt: 'Development and system integration illustration',
  },
  {
    step: '04',
    label: 'Launch',
    detail: 'Run in your environment, then hand off or keep improving.',
    output: 'Owned by you',
    image: '/images/flow/launch.png',
    imageAlt: 'Deployment and operational readiness illustration',
  },
];

const OPERATING_LAYERS = [
  'Company data',
  'Existing tools',
  'Approved model',
  'Cloud or local',
  'Human review',
];

const ENGAGEMENTS = [
  {
    phase: 'PILOT',
    label: 'Pilot',
    title: 'Prove one workflow.',
    detail: 'A focused build around one painful workflow, using real inputs and a clear success measure.',
    meta: 'Focused scope',
  },
  {
    phase: 'PRODUCTION BUILD',
    label: 'Production build',
    title: 'Ship the agentic OS solution.',
    detail: 'A full implementation with integrations, governance, deployment, documentation, and handoff.',
    meta: 'Production-ready',
  },
  {
    phase: 'EMBEDDED TEAM',
    label: 'Embedded team',
    title: 'Keep expanding the system.',
    detail: 'We work alongside your team to add tools, workflows, and agent capabilities as new problems appear.',
    meta: 'Continuous buildout',
  },
];

const COMPARISON = [
  ['Built around your workflow', 'Generic screens', 'Possible, slow', 'Yes'],
  ['Runs inside your environment', 'Usually no', 'Yes', 'Yes'],
  ['Model and cloud flexibility', 'Vendor choice', 'You build it', 'Yes'],
  ['Custom tools and integrations', 'Limited', 'Expensive', 'Included in scope'],
  ['Who owns the system', 'The vendor', 'You', 'You'],
];

const FlowSection = () => (
  <section id="engagement-flow" className="pricing-flow-section">
    <div className="flow-shell">
      <Reveal className="flow-heading">
        <span className="flow-eyebrow">THE FLOW</span>
        <h2>
          <span>From workflow to</span>
          <span className="flow-heading-accent">running system.</span>
        </h2>
        <p>A structured path from understanding your workflow to delivering an operational AI system.</p>
      </Reveal>

      <Reveal delay={100} className="flow-journey">
        <ol className="flow-steps">
          {FLOW_STEPS.map((phase, index) => (
            <li className="flow-step" key={phase.step} style={{ '--flow-step-index': index }}>
              <span className="flow-node" aria-hidden="true">{phase.step}</span>
              <span className="flow-connector" aria-hidden="true" />
              <article className="flow-card">
                <span className="flow-card-step">{phase.step}</span>
                <h3>{phase.label}</h3>
                <p className="flow-card-detail">{phase.detail}</p>
                <div className="flow-illustration">
                  <img
                    src={phase.image}
                    alt={phase.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flow-outcome">
                  <span>{phase.output}</span>
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M3.75 10h12.5m-5-5 5 5-5 5" />
                  </svg>
                </div>
              </article>
            </li>
          ))}
        </ol>
        <svg
          className="flow-tablet-connector"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M75 2H100V50H25V54" />
          <path className="flow-tablet-progress" d="M75 2H100V50H25V54" pathLength="1" />
        </svg>
      </Reveal>
    </div>
  </section>
);

const EngagementModelsSection = () => {
  const [activeStep, setActiveStep] = useState(0);

  const handleCardKeyDown = (event, index) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    setActiveStep(index);
  };

  return (
    <section id="engagement-models" className="pricing-engagement-section py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="engagement-models-grid grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="engagement-models-intro lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal className="engagement-models-heading">
              <span className="engagement-eyebrow">ENGAGEMENT MODELS</span>
              <h2>Start with one workflow. Expand when it proves itself.</h2>
              <p>
                The model depends on risk, access, and urgency. The goal is always the same:
                a useful system running against the work your team actually needs done.
              </p>
            </Reveal>

            <div
              className="engagement-stepper"
              role="group"
              aria-label="Select an engagement model"
              style={{ '--engagement-progress': `${activeStep * 50}%` }}
            >
              <span className="engagement-stepper-track" aria-hidden="true" />
              {ENGAGEMENTS.map((model, index) => (
                <button
                  type="button"
                  className={`engagement-step${activeStep === index ? ' is-active' : ''}`}
                  key={model.label}
                  aria-label={`Select ${model.label} engagement`}
                  aria-controls={`engagement-card-${index}`}
                  aria-current={activeStep === index ? 'step' : undefined}
                  aria-pressed={activeStep === index}
                  onClick={() => setActiveStep(index)}
                >
                  <span className="engagement-step-node" aria-hidden="true" />
                  <span>{`0${index + 1}`}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="engagement-cards grid gap-5 lg:col-span-7" aria-label="Engagement options">
            {ENGAGEMENTS.map((model, index) => (
              <article
                className={`engagement-card${activeStep === index ? ' is-active' : ''}`}
                id={`engagement-card-${index}`}
                key={model.label}
                role="button"
                tabIndex={0}
                aria-pressed={activeStep === index}
                aria-labelledby={`engagement-card-title-${index}`}
                aria-describedby={`engagement-card-detail-${index}`}
                onClick={() => setActiveStep(index)}
                onKeyDown={(event) => handleCardKeyDown(event, index)}
              >
                <span className="engagement-bezel engagement-bezel-top" aria-hidden="true" />
                <span className="engagement-bezel engagement-bezel-bottom" aria-hidden="true" />
                <div className="engagement-card-topline">
                  <span className="engagement-phase">
                    <span className="engagement-phase-number">{`0${index + 1}`}</span>
                    <span className="engagement-phase-slash">/</span>
                    <span>{model.phase}</span>
                  </span>
                  <span className="engagement-card-meta">{model.meta}</span>
                </div>
                <h3 id={`engagement-card-title-${index}`}>{model.title}</h3>
                <p id={`engagement-card-detail-${index}`}>{model.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductProof = ({ product, index }) => (
  <Reveal delay={index * 80} className="flex min-h-full flex-col rounded-xl border border-border bg-surface/70 p-6">
    <div className="flex items-center gap-3">
      <span
        className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-canvas"
        style={{ color: `var(--color-${product.accent})` }}
      >
        <LogoMark variant={product.id} size={20} />
      </span>
      <div>
        <h3 className="text-lg font-medium text-ink">
          <Link to={generatePath('product', { slug: product.id })} className="product-proof-link">
            {product.name}
          </Link>
        </h3>
        <p className="text-xs text-muted">{product.category}</p>
      </div>
    </div>
    <p className="mt-5 flex-1 text-sm leading-relaxed text-muted">{product.tagline}</p>
  </Reveal>
);

function PricingPage() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    document.title = 'How We Work — Aequitas AI';
  }, []);

  return (
    <div className="site-pricing-page min-h-screen bg-canvas text-ink">
      <Navigation />

      <section className="pricing-hero-section relative overflow-hidden pt-20 pb-14 sm:pt-28 sm:pb-18">
        <video
          className="pricing-hero-background-video"
          src="/images/bgVideo2.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="pricing-hero-overlay" aria-hidden="true" />
        <div className="pricing-hero-content relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-wide text-primary">How we work</span>
            <h1 className="mt-5 text-4xl font-medium tracking-tight text-ink sm:text-6xl" style={{ textWrap: 'balance' }}>
              From company problem to operating agentic OS.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              We do not sell a generic tool and ask your team to adapt. We build around the workflow,
              data, approvals, and deployment constraints your company already has.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ContactModalLink
                className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-ink"
              >
                Scope a workflow
              </ContactModalLink>
              <a
                href="#engagement-flow"
                className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-primary/50"
              >
                See the flow
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/70 p-5 shadow-[0_1.5rem_5rem_oklch(0.25_0.04_24_/_0.10)]">
              <div className="absolute inset-0 grid-veil opacity-40" aria-hidden="true" />
              <div className="relative grid gap-4">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">Engagement control loop</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">Client-owned</span>
                </div>

                <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
                  <div className="rounded-xl border border-border bg-canvas/70 p-4">
                    <span className="font-mono text-[11px] uppercase tracking-wide text-faint">Inputs</span>
                    <div className="mt-4 grid gap-2">
                      {['Workflow pain', 'Private data', 'Current tools'].map((item) => (
                        <span key={item} className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-muted">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid place-items-center gap-2 py-2">
                    <span className="hidden h-px w-12 bg-border md:block" />
                    <div className="grid h-24 w-24 place-items-center rounded-full border border-primary/40 bg-canvas text-primary shadow-[0_0_3rem_oklch(0.585_0.230_27_/_0.18)]">
                      <LogoMark variant="aequitas" size={34} />
                    </div>
                    <span className="hidden h-px w-12 bg-border md:block" />
                  </div>

                  <div className="rounded-xl border border-border bg-canvas/70 p-4">
                    <span className="font-mono text-[11px] uppercase tracking-wide text-faint">Outputs</span>
                    <div className="mt-4 grid gap-2">
                      {['Agentic OS solution', 'Production workflow', 'Owned handoff'].map((item) => (
                        <span key={item} className="rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-sm text-ink">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-2 border-t border-border pt-4 sm:grid-cols-5">
                  {OPERATING_LAYERS.map((layer) => (
                    <span key={layer} className="rounded-md bg-canvas px-3 py-2 text-center text-xs text-muted">
                      {layer}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FlowSection />

      <EngagementModelsSection />

      <section className="pricing-comparison-section border-t border-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-wide text-faint">The difference</span>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-4xl" style={{ textWrap: 'balance' }}>
              Why not just buy a tool?
            </h2>
          </Reveal>

          <Reveal className="mt-10 overflow-x-auto rounded-2xl border border-border bg-surface/60">
            <table className="w-full min-w-[42rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-4 pl-5 pr-4 text-sm font-medium text-muted">&nbsp;</th>
                  <th scope="col" className="px-4 py-4 text-sm font-medium text-muted">AI tool</th>
                  <th scope="col" className="px-4 py-4 text-sm font-medium text-muted">In-house build</th>
                  <th scope="col" className="py-4 pl-4 pr-5 text-sm font-medium text-primary">Aequitas</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([dimension, tool, inhouse, us]) => (
                  <tr key={dimension} className="border-b border-border last:border-b-0">
                    <th scope="row" className="py-4 pl-5 pr-4 text-sm font-normal text-ink">{dimension}</th>
                    <td className="px-4 py-4 text-sm text-faint">{tool}</td>
                    <td className="px-4 py-4 text-sm text-faint">{inhouse}</td>
                    <td className="py-4 pl-4 pr-5 text-sm font-medium text-ink">{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="pricing-proof-section border-t border-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-wide text-faint">Proof</span>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-4xl" style={{ textWrap: 'balance' }}>
              Three products that started as real workflow problems.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {products.map((product, index) => (
              <ProductProof key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-next-step border-t border-border py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-wide text-faint">Next step</span>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
              Bring the workflow. We will tell you what should be automated.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted">
              We will scope what an agent can safely take over, what should stay human,
              and what it would take to deploy inside your environment.
            </p>
            <ContactModalLink
              className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-ink glow-primary"
            >
              Contact us
            </ContactModalLink>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default PricingPage;
