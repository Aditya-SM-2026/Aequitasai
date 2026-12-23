import { motion } from 'framer-motion';
import tiles from '@data/what-we-build.json';

const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const WhatWeBuildSection = () => {
  return (
    <section id="what-we-build" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          className="max-w-2xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">What we build</span>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-4xl" style={{ textWrap: 'balance' }}>
            Bring us the problem. We build the system around it.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Most of our work is custom, built around your tools and data.
          </p>
        </motion.div>

        <motion.div
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {tiles.map((tile) => (
            <motion.article
              key={tile.title}
              variants={fadeUp}
              className="rounded-lg border border-border bg-surface p-6"
            >
              <h3 className="text-base font-medium text-ink">{tile.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{tile.detail}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhatWeBuildSection;
