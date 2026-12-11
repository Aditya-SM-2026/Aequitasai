import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

/* Small line-art glyphs, matched to a stack item by keyword. */
const GLYPHS = {
  agent: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="8" opacity="0.5" />
      <circle cx="20" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="4" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  vm: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" opacity="0.55" />
    </>
  ),
  cloud: (
    <>
      <ellipse cx="12" cy="7" rx="7" ry="3" />
      <path d="M5 7v10c0 1.7 3.1 3 7 3s7-1.3 7-3V7" />
      <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" opacity="0.55" />
    </>
  ),
  playwright: (
    <>
      <path d="M4 6h16v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6Z" />
      <path d="M10 11l4 2.5-4 2.5v-5Z" fill="currentColor" stroke="none" />
    </>
  ),
  version: (
    <>
      <circle cx="6" cy="6" r="2.4" />
      <circle cx="6" cy="18" r="2.4" />
      <circle cx="18" cy="12" r="2.4" />
      <path d="M6 8.4v7.2M8.2 6h4a4 4 0 0 1 4 4v0.5" />
    </>
  ),
  fleet: (
    <>
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="M7.5 7.2 10.5 16M16.5 7.2 13.5 16M8 6h8" opacity="0.7" />
    </>
  ),
  vault: (
    <>
      <rect x="4" y="9" width="16" height="11" rx="2.5" />
      <path d="M8 9V6.5a4 4 0 0 1 8 0V9" />
      <circle cx="12" cy="14.5" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  jobs: (
    <>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 4v4h-4" />
    </>
  ),
  ir: (
    <>
      <path d="M8 4 4 12l4 8M16 4l4 8-4 8" />
      <path d="M10.5 9l3 6" opacity="0.6" />
    </>
  ),
};

const match = (label) => {
  const l = label.toLowerCase();
  if (l.includes('agent') || l.includes('sdk')) return 'agent';
  if (l.includes('micro-vm') || l.includes('isolated') || l.includes('sandbox')) return 'vm';
  if (l.includes('workspace') || l.includes('s3') || l.includes('cloud')) return 'cloud';
  if (l.includes('playwright')) return 'playwright';
  if (l.includes('versioned') || l.includes('ir')) return 'version';
  if (l.includes('worker') || l.includes('fleet') || l.includes('distributed')) return 'fleet';
  if (l.includes('vault') || l.includes('case-bound')) return 'vault';
  if (l.includes('background') || l.includes('job') || l.includes('durable')) return 'jobs';
  return 'ir';
};

const TechSymbol = ({ label, accentVar, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, ease: EASE, delay }}
    whileHover={{ y: -3 }}
    className="flex items-center gap-2.5 rounded-lg border border-border bg-surface px-3 py-2"
  >
    <span
      className="flex h-8 w-8 flex-none items-center justify-center rounded-md"
      style={{ color: accentVar, background: `color-mix(in oklch, ${accentVar} 12%, transparent)` }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {GLYPHS[match(label)]}
      </svg>
    </span>
    <span className="text-sm text-ink">{label}</span>
  </motion.div>
);

/** Renders a " · "-separated stack string as symbol chips. */
export const TechStack = ({ stack, accentVar }) => (
  <div className="flex flex-wrap gap-2.5">
    {stack.split('·').map((item, i) => (
      <TechSymbol key={item} label={item.trim()} accentVar={accentVar} delay={i * 0.06} />
    ))}
  </div>
);

export default TechSymbol;
