import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getRouteByName } from '@app/router';
import LogoMark from '@components/ui/logo-mark';

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const SIGNALS = [
  {
    label: 'Work',
    title: 'Backlog, tests, documents, requests',
  },
  {
    label: 'Context',
    title: 'Your data, rules, systems, approvals',
  },
  {
    label: 'Outcome',
    title: 'A workflow your team can own',
  },
];

const PrinciplesSection = () => (
  <section className="point-of-view-section border-t border-border">
    <div className="point-of-view-shell mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
      <motion.header
        className="point-of-view-heading"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
      >
        <div className="point-of-view-kicker">
          <span>01</span>
          <i aria-hidden="true" />
          <span>Our point of view</span>
        </div>

        <div className="point-of-view-title-row">
          <h2>Your recurring problems deserve more than another tool.</h2>
          <div className="point-of-view-intro-copy">
            <p>We build workflows around your data, people, and approvals.</p>
            <Link to={getRouteByName('pricing')} className="point-of-view-link">
              Explore the systems
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4.75 10H15.25M10 4.75L15.25 10L10 15.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </motion.header>

      <motion.div
        className="point-of-view-flow"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.article className="point-of-view-state point-of-view-before" variants={fadeUp}>
          <span className="point-of-view-state-label"><i /> Before / the friction</span>
          <h3>Repeated handoffs</h3>
          <p>People chase context, tools, files, and approvals to keep the work moving.</p>
          <div className="point-of-view-fragments" aria-hidden="true">
            <span>Files</span><span>Tools</span><span>Approvals</span>
          </div>
        </motion.article>

        <motion.div className="point-of-view-bridge" variants={fadeUp} role="img" aria-label="Aequitas turns fragmented work into an owned workflow">
          <span className="point-of-view-bridge-line" aria-hidden="true" />
          <div className="point-of-view-bridge-mark">
            <LogoMark variant="aequitas" size={34} />
          </div>
          <span className="point-of-view-bridge-name">Aequitas AI</span>
          <span className="point-of-view-bridge-line" aria-hidden="true" />
        </motion.div>

        <motion.article className="point-of-view-state point-of-view-after" variants={fadeUp}>
          <span className="point-of-view-state-label"><i /> After / the shift</span>
          <h3>Owned execution</h3>
          <p>The workflow runs as a company-specific system your team can use and own.</p>
          <div className="point-of-view-fragments" aria-hidden="true">
            <span>Context</span><span>Execution</span><span>Ownership</span>
          </div>
        </motion.article>
      </motion.div>

      <div className="point-of-view-signals" aria-label="How we build">
        {SIGNALS.map((item, index) => (
          <motion.article
            key={item.label}
            className="point-of-view-signal"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: index * 0.08 }}
          >
            <div className="point-of-view-signal-top">
              <span className="point-of-view-signal-number">0{index + 1}</span>
              <span>{item.label}</span>
            </div>
            <h3>{item.title}</h3>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default PrinciplesSection;
