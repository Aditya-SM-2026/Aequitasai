import { motion } from 'framer-motion';
import clients from '@data/clients.json';
import ClientLogo from '@components/ui/client-logos';

const EASE = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const ClientsSection = () => {
  return (
    <section id="clients" className="client-wall-section relative overflow-hidden border-t border-border py-16 sm:py-20">
      <div className="grid-veil pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div
          className="client-wall-heading mx-auto max-w-3xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
        >
          <span className="font-mono text-xs uppercase tracking-wide text-faint">Clients</span>
          <h2 className="mt-4 text-4xl font-medium tracking-tight text-ink sm:text-6xl" style={{ textWrap: 'balance' }}>
            The teams we build for.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Engineering, QA, and legal teams who needed a system built around their own
            workflow, not another tool to adopt.
          </p>
        </motion.div>

        <motion.div
          className="mt-14 sm:mt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
            {clients.map((client) => (
              <li
                key={client.id}
                className="flex h-40 flex-col items-center justify-center gap-2 bg-canvas px-5 sm:h-44"
              >
                <ClientLogo logo={client.logo} name={client.name} className="h-20 w-32" />
                <span className="text-center text-sm font-semibold text-ink">{client.name}</span>
                {client.sector && (
                  <span className="text-center font-mono text-[10px] uppercase tracking-widest text-faint">
                    {client.sector}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsSection;
