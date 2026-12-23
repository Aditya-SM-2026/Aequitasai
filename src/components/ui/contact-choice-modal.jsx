import { Link } from 'react-router-dom';

const PHONE_DISPLAY = '+12293039101';
const PHONE_HREF = 'tel:+12293039101';
const EMAIL_ADDRESS = 'hemanth@aequitasai.com';

const ContactChoiceModal = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[700] flex items-center justify-center px-5 py-6" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-ink/35 backdrop-blur-sm"
        aria-label="Close contact options"
        onClick={onClose}
      />

      <section
        className="relative w-full max-w-md rounded-xl border border-border bg-surface p-6 text-ink shadow-[0_2rem_6rem_oklch(0_0_0/0.24)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-choice-title"
      >
        <button
          type="button"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition hover:border-primary hover:text-primary"
          aria-label="Close"
          onClick={onClose}
        >
          <span aria-hidden="true">x</span>
        </button>

        <span className="font-mono text-xs uppercase tracking-[0.1em] text-primary">Contact us</span>
        <h2 id="contact-choice-title" className="mt-3 text-2xl font-semibold tracking-tight text-ink">
          How would you like to connect?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Send us your workflow, call us, or email us directly.
        </p>

        <div className="mt-6 grid gap-3">
          <Link
            to="/contact"
            data-contact-modal-bypass="true"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-md border border-border bg-canvas px-5 py-3 text-sm font-semibold text-ink transition hover:border-primary hover:text-primary"
          >
            Fill in a short form
          </Link>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-ink transition hover:brightness-95"
          >
            Call {PHONE_DISPLAY}
          </a>
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="inline-flex items-center justify-center rounded-md border border-border bg-canvas px-5 py-3 text-sm font-semibold text-ink transition hover:border-primary hover:text-primary"
          >
            Email {EMAIL_ADDRESS}
          </a>
        </div>
      </section>
    </div>
  );
};

export default ContactChoiceModal;
