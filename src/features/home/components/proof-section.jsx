import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const SPECS = [
  {
    label: 'Deterministic',
    title: 'No model in the execution path.',
    detail: 'Agents plan the work, but runs execute identically every time. A failure means a real defect — not model randomness.',
  },
  {
    label: 'Isolated',
    title: 'Sandboxed, with no open egress.',
    detail: 'Work runs in isolated environments with gated access, so you can grant an agent real permissions without exposing the company.',
  },
  {
    label: 'Grounded',
    title: 'Scoped to your data, not the web.',
    detail: 'Context is bound to the project, matter, or environment it belongs to. Nothing bleeds across boundaries.',
  },
  {
    label: 'Portable',
    title: 'Your model. Your cloud. Your code.',
    detail: 'Claude, OpenAI, Gemini or private models; AWS, Azure, GCP or on-prem. You own what we build at the end of it.',
  },
];

const ProofSection = () => {
  return (
    <section className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-2xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Why this holds up</span>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-4xl" style={{ textWrap: 'balance' }}>
            Built like production software, not like a demo.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Anyone can wire a model to a prompt. Running it against real systems, on real data,
            without breaking things is the hard part — and that is the part we engineer for.
          </p>
        </motion.div>

        <motion.dl
          className="mt-12 border-t border-border"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {SPECS.map((spec) => (
            <motion.div
              key={spec.label}
              variants={fadeUp}
              className="grid gap-2 border-b border-border py-6 md:grid-cols-[10rem_1fr] md:gap-10 md:py-7"
            >
              <dt className="pt-0.5 font-mono text-xs uppercase tracking-[0.1em] text-primary">
                {spec.label}
              </dt>
              <dd className="md:flex md:items-baseline md:gap-10">
                <p className="text-lg font-medium leading-snug text-ink md:w-72 md:flex-none">
                  {spec.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted md:mt-0">{spec.detail}</p>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default ProofSection;
