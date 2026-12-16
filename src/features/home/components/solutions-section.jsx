import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import solutions from '@data/solutions.json';
import ContactModalLink from '@components/ui/contact-modal-link';

const EASE = [0.16, 1, 0.3, 1];
const ROTATION_MS = 3000;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const getVisibleSolutions = (activeIndex) => [
  solutions[activeIndex],
  solutions[(activeIndex + 1) % solutions.length],
];

const SolutionCard = ({ item }) => (
  <article className="solutions-showcase-card group overflow-hidden rounded-2xl border border-border bg-surface">
    <div className="solutions-showcase-image relative aspect-[16/8.6] overflow-hidden bg-canvas">
      <img
        src={item.image}
        alt={item.imageAlt}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,oklch(0_0_0/0.24))]" />
    </div>
    <div className="solutions-showcase-copy p-6 sm:p-8">
      <span className="solutions-showcase-label font-mono text-xs uppercase tracking-wide text-primary">{item.label}</span>
      <h3 className="mt-4 max-w-xl text-2xl font-medium tracking-tight text-ink sm:text-3xl" style={{ textWrap: 'balance' }}>
        {item.title}
      </h3>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{item.detail}</p>
    </div>
  </article>
);

const SolutionsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const visibleSolutions = getVisibleSolutions(activeIndex);

  useEffect(() => {
    if (shouldReduceMotion || solutions.length <= 2) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % solutions.length);
    }, ROTATION_MS);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  return (
    <section id="solutions" className="solutions-showcase border-t border-border py-16 sm:py-20" aria-labelledby="solutions-heading">
      <div className="solutions-showcase-shell mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div
          className="solutions-showcase-heading max-w-2xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
        >
          <span className="solutions-showcase-eyebrow font-mono text-xs uppercase tracking-wide text-faint">Where we see the work</span>
          <h2 id="solutions-heading" className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-4xl" style={{ textWrap: 'balance' }}>
            Where complex work becomes repeatable.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            We look for work that still depends on manual coordination: scattered context,
            repeated checks, approvals, and systems that do not naturally move together.
          </p>
        </motion.div>

        <motion.div
          className="solutions-carousel mt-10"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="solutions-carousel-frame">
            <AnimatePresence initial={false}>
              <motion.div
                key={activeIndex}
                className="solutions-carousel-pair"
                initial={shouldReduceMotion ? false : { x: '-4%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { x: '4%', opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                {visibleSolutions.map((item) => (
                  <SolutionCard key={`${activeIndex}-${item.label}`} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="solutions-showcase-more mt-8 text-sm text-muted"
        >
          Something else entirely?{' '}
          <ContactModalLink className="font-medium text-ink underline underline-offset-4 hover:text-primary">
            Tell us the problem
          </ContactModalLink>
        </motion.p>
      </div>
    </section>
  );
};

export default SolutionsSection;
