import { motion } from 'framer-motion';
import ContactModalLink from '@components/ui/contact-modal-link';

const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const FinalCtaSection = () => {
  return (
    <section className="site-final-cta border-t border-border py-20 sm:py-28">
      <motion.div
        className="site-final-cta-inner mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
      >
        <motion.h2 variants={fadeUp} className="text-3xl font-medium tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
          What is the work your team never gets to?
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
          Tell us the workflow and the systems it touches. We'll come back with what an agent
          could take over — and what it shouldn't.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center justify-center gap-3">
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2, ease: EASE }}>
            <ContactModalLink
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-ink glow-primary"
            >
              Contact us
            </ContactModalLink>
          </motion.div>
          <span className="text-xs text-faint">We usually reply within one business day.</span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FinalCtaSection;
