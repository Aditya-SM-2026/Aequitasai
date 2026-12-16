import { motion, useReducedMotion } from 'framer-motion';
import ContactModalLink from '@components/ui/contact-modal-link';

const EASE = [0.16, 1, 0.3, 1];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.06 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const headingSequence = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.08 } },
};

const lineReveal = {
  hidden: { opacity: 0, y: 24, clipPath: 'inset(0 0 100% 0)' },
  show: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.75, ease: EASE },
  },
};

const FinalCtaSection = () => {
  const reduceMotion = useReducedMotion();
  const revealProps = reduceMotion
    ? { initial: false }
    : {
      initial: 'hidden',
      whileInView: 'show',
      viewport: { once: true, amount: 0.25 },
    };

  return (
    <section className="site-final-cta" aria-labelledby="final-cta-heading">
      <div className="site-final-cta-waves" aria-hidden="true">
        <span className="site-final-cta-wave site-final-cta-wave-top" />
        <span className="site-final-cta-wave site-final-cta-wave-mid" />
        <span className="site-final-cta-wave site-final-cta-wave-bottom" />
      </div>

      <div className="site-final-cta-layout">
        <motion.div className="site-final-cta-copy" variants={stagger} {...revealProps}>
          <motion.p className="site-final-cta-eyebrow" variants={fadeUp}>
            Let&apos;s build something meaningful
          </motion.p>
          <motion.h2
            id="final-cta-heading"
            variants={headingSequence}
            aria-label="What is the work your team never gets to?"
          >
            <motion.span variants={lineReveal} aria-hidden="true">What is the work</motion.span>
            <motion.span variants={lineReveal} aria-hidden="true">
              your team <span className="site-final-cta-highlight">never</span>
            </motion.span>
            <motion.span variants={lineReveal} aria-hidden="true">
              <span className="site-final-cta-highlight">gets to?</span>
            </motion.span>
          </motion.h2>
          <motion.span className="site-final-cta-heading-rule" variants={fadeUp} aria-hidden="true" />
        </motion.div>

        <span className="site-final-cta-divider" aria-hidden="true" />

        <motion.aside className="site-final-cta-panel" variants={stagger} {...revealProps}>
          <motion.p className="site-final-cta-panel-label" variants={fadeUp}>
            <span aria-hidden="true" />
            AI systems. Built around your work.
          </motion.p>
          <motion.p className="site-final-cta-description" variants={fadeUp}>
            Tell us the workflow and the systems it touches.
          </motion.p>
          <motion.p className="site-final-cta-description-secondary" variants={fadeUp}>
            We&apos;ll come back with what an agent could take over — and what it shouldn&apos;t.
          </motion.p>
          <motion.div
            className="site-final-cta-action"
            variants={fadeUp}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            <ContactModalLink className="site-final-cta-button">
              <span>Let&apos;s Talk</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 15 15 5M6 5h9v9" />
              </svg>
            </ContactModalLink>
          </motion.div>
          <motion.p className="site-final-cta-reply" variants={fadeUp}>
            We usually reply within one business day.
          </motion.p>
        </motion.aside>
      </div>
    </section>
  );
};

export default FinalCtaSection;
