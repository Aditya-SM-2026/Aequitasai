import { motion } from 'framer-motion';
import LogoMark from '@components/ui/logo-mark';

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const SIGNALS = [
  {
    id: 'R1',
    label: 'Work',
    title: 'Backlog, tests, documents, requests',
    icon: 'work',
  },
  {
    id: 'R2',
    label: 'Context',
    title: 'Your data, rules, systems, approvals',
    icon: 'context',
  },
  {
    id: 'R3',
    label: 'Outcome',
    title: 'A workflow your team can own',
    icon: 'outcome',
  },
];

const BEFORE_TAGS = [
  { label: 'Files', icon: 'files' },
  { label: 'Tools', icon: 'tools' },
  { label: 'Approvals', icon: 'approvals' },
];

const AFTER_TAGS = [
  { label: 'Control', icon: 'control' },
  { label: 'Execution', icon: 'execution' },
  { label: 'Ownership', icon: 'ownership' },
];

const WorkflowIcon = ({ name }) => {
  const icons = {
    files: (
      <>
        <path d="M5 2.75h6l4 4v10.5H5z" />
        <path d="M11 2.75v4h4M7.5 10h5M7.5 13h5" />
      </>
    ),
    tools: (
      <>
        <path d="m2.5 6 7.5-4 7.5 4-7.5 4zM2.5 10l7.5 4 7.5-4M2.5 14l7.5 4 7.5-4" />
      </>
    ),
    approvals: (
      <>
        <circle cx="10" cy="10" r="7.5" />
        <path d="m6.5 10 2.2 2.2 4.8-4.8" />
      </>
    ),
    control: (
      <>
        <path d="M3 5h14M3 10h14M3 15h14" />
        <path d="M7 3.5v3M13 8.5v3M9 13.5v3" />
      </>
    ),
    execution: <path d="M11.5 1.5 4 11h5l-.5 7.5L16 9h-5z" />,
    ownership: (
      <>
        <path d="m10 2 7 4v8l-7 4-7-4V6zM3 6l7 4 7-4M10 10v8" />
      </>
    ),
    work: (
      <>
        <path d="m2 6 8-4 8 4-8 4zM2 10l8 4 8-4M2 14l8 4 8-4" />
      </>
    ),
    context: (
      <>
        <ellipse cx="10" cy="4.5" rx="7" ry="2.5" />
        <path d="M3 4.5v11c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-11M3 10c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
      </>
    ),
    outcome: (
      <>
        <path d="M11.5 2.5c2.4-1.4 4.3-1.4 6-1-.4 3.1-1.2 5.3-3.1 7.2l-5.8 5.8-4.2-4.2z" />
        <path d="m4.7 10.3-2.8.8-.8 4.2 4.2-.8M9.7 15.3l-.8 2.8-4.2.8.8-4.2M12.5 6.5h.01" />
      </>
    ),
  };

  return (
    <svg
      className="point-of-view-icon"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
};

const PrinciplesSection = () => (
  <section className="point-of-view-section border-t border-border">
    <div className="point-of-view-shell mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
      {/* <div className="point-of-view-brand" role="img" aria-label="Aequitas AI">
        <LogoMark variant="aequitas" size={58} />
        <span>AEQUITAS AI</span>
      </div> */}

      <motion.div
        className="point-of-view-flow"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.article className="point-of-view-state point-of-view-before" variants={fadeUp}>
          <span className="point-of-view-state-label"><i /> Before / the friction</span>
          <h3>Repeated handoffs</h3>
          <p>People chase context, tools, files, and approvals to keep the work moving.</p>
          <div className="point-of-view-fragments">
            {BEFORE_TAGS.map((tag) => (
              <span key={tag.label}><WorkflowIcon name={tag.icon} />{tag.label}</span>
            ))}
          </div>
        </motion.article>

        <motion.div className="point-of-view-bridge" variants={fadeUp} role="img" aria-label="Aequitas AI transforms disconnected workflows into owned execution">
          <span className="point-of-view-bridge-line point-of-view-bridge-line-left" aria-hidden="true" />
          <div className="point-of-view-bridge-orbit">
            <div className="point-of-view-bridge-mark">
              <LogoMark variant="aequitas" size={70} />
              <span className="point-of-view-bridge-name">AEQUITAS AI</span>
            </div>
          </div>
          <span className="point-of-view-bridge-line point-of-view-bridge-line-right" aria-hidden="true" />
        </motion.div>

        <motion.article className="point-of-view-state point-of-view-after" variants={fadeUp}>
          <span className="point-of-view-state-label"><i /> After / the shift</span>
          <h3>Owned execution</h3>
          <p>The workflow runs as a company-specific system your team can use and own.</p>
          <div className="point-of-view-fragments">
            {AFTER_TAGS.map((tag) => (
              <span key={tag.label}><WorkflowIcon name={tag.icon} />{tag.label}</span>
            ))}
          </div>
        </motion.article>
      </motion.div>

      <div className="point-of-view-signals" aria-label="Three stages of the workflow">
        {SIGNALS.map((item, index) => (
          <motion.article
            key={item.id}
            className="point-of-view-signal"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: index * 0.08 }}
          >
            <span className="point-of-view-signal-icon"><WorkflowIcon name={item.icon} /></span>
            <div className="point-of-view-signal-content">
              <div className="point-of-view-signal-top">
                <span className="point-of-view-signal-number">{item.id}</span>
                <span>{item.label}</span>
              </div>
              <h3>{item.title}</h3>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default PrinciplesSection;
