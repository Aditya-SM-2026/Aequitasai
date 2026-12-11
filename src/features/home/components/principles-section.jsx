import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getRouteByName } from '@app/router';

const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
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

const PrinciplesSection = () => {
  return (
    <section className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          className="max-w-4xl"
        >
          <span className="font-mono text-xs uppercase tracking-wide text-faint">Our point of view</span>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
            Your recurring problems deserve more than another tool.
          </h2>
          <div className="mt-4 flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              We build workflows around your data, people, and approvals.
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_24px_80px_rgba(8,32,21,0.06)]"
        >
          <motion.div
            variants={fadeUp}
            className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:p-10"
          >
            <div className="rounded-2xl bg-canvas p-6">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-faint">Before</span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink">Repeated handoffs</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">People chase context, tools, files, and approvals to keep the work moving.</p>
            </div>

            <div className="principles-aequitas-bridge flex items-center justify-center lg:w-36">
              <div className="flex w-full items-center gap-3 text-primary">
                <span className="hidden h-px flex-1 bg-primary/25 lg:block" />
                <span className="rounded-full border border-primary/25 bg-primary/5 px-4 py-2 text-xs font-semibold">
                  Aequitas
                </span>
                <span className="hidden h-px flex-1 bg-primary/25 lg:block" />
              </div>
            </div>

            <div className="rounded-2xl bg-primary/5 p-6">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary">After</span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink">Owned execution</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">The workflow runs as a company-specific system your team can use and own.</p>
            </div>
          </motion.div>

          <div className="grid gap-px bg-border sm:grid-cols-3">
            {SIGNALS.map((item, index) => (
              <motion.div key={item.label} variants={fadeUp} className="bg-canvas p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-primary">{String(index + 1).padStart(2, '0')}</span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-faint">{item.label}</span>
                </div>
                <h3 className="mt-8 max-w-xs text-lg font-semibold leading-snug text-ink">{item.title}</h3>
              </motion.div>
            ))}
          </div>

        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          className="mt-5 flex justify-end"
        >
          <Link
            to={getRouteByName('pricing')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-primary"
          >
            Explore the systems
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4.75 10H15.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M10 4.75L15.25 10L10 15.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PrinciplesSection;
