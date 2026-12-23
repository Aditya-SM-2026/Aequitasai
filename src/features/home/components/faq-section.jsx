import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import faqData from '@data/home-faq.json';
import ContactModalLink from '@components/ui/contact-modal-link';

const EASE = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const FAQItem = ({ faq, isOpen, onToggle }) => {
  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [faq.answer]);

  return (
    <button
      type="button"
      className={`flex w-full items-start justify-between gap-3 overflow-hidden border-b border-border py-6 text-left transition-colors duration-200 sm:gap-6 ${
        isOpen ? 'text-ink' : 'text-muted hover:text-ink'
      }`}
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${faq.id}`}
    >
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-medium text-ink sm:text-lg">{faq.question}</h3>
        <div
          id={`faq-answer-${faq.id}`}
          ref={contentRef}
          className="overflow-hidden transition-all duration-300"
          style={{ height: isOpen ? `${contentHeight}px` : '0px' }}
        >
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{faq.answer}</p>
        </div>
      </div>
      <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center overflow-hidden" aria-hidden="true">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
        >
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
    </button>
  );
};

const FaqSection = () => {
  const [openId, setOpenId] = useState(faqData[0]?.id ?? null);

  return (
    <section id="faq" className="faq-section-refresh border-t border-border py-20 sm:py-28" aria-labelledby="faq-heading">
      <div className="faq-refresh-layout mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <motion.div className="faq-refresh-heading max-w-xl" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Questions</span>
          <h2 id="faq-heading" className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-5xl">FAQ</h2>
        </motion.div>

        <motion.div
          className="faq-refresh-list mt-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {faqData.map((faq) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openId === faq.id}
              onToggle={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
            />
          ))}
        </motion.div>

        <motion.div
          className="faq-refresh-cta mt-10 rounded-xl border border-border bg-surface p-6 sm:p-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
        >
          <h3 className="text-lg font-medium text-ink">Still have questions?</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Reach out and we'll walk you through whichever product fits —{' '}
            <ContactModalLink className="text-ink underline decoration-border underline-offset-4 hover:text-primary">
              get in touch here
            </ContactModalLink>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FaqSection;
