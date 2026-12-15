import Reveal from '@components/ui/reveal';

function ContactHero() {
  const emailAddress = 'hemanth@aequitasai.com';

  return (
    <section className="contact-page-hero relative overflow-hidden py-20 sm:py-28" id="contact">
      <div className="grid-veil pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="contact-page-layout relative mx-auto max-w-lg px-5 sm:px-6">
        <Reveal className="contact-page-heading mb-14 text-center">
          <span className="font-mono text-xs uppercase tracking-wide text-faint">Contact us</span>
          <h1 className="mt-4 text-4xl font-medium tracking-tight text-ink sm:text-5xl" style={{ textWrap: 'balance' }}>
            We&apos;re handling contact by email for now.
          </h1>
          <p className="mt-4 text-muted">
            Please send your message to the address below and we&apos;ll get back to you as soon as we can.
          </p>
        </Reveal>

        <Reveal delay={100} className="contact-page-card rounded-xl border border-border bg-surface p-8">
          <div className="space-y-6 text-center">
            <div className="rounded-lg border border-border bg-canvas px-6 py-8">
              <p className="text-sm font-medium uppercase tracking-wide text-muted">Email us</p>
              <a
                className="mt-3 block text-2xl font-medium tracking-tight text-ink transition-colors hover:text-primary sm:text-3xl"
                href={`mailto:${emailAddress}`}
              >
                {emailAddress}
              </a>
            </div>

            <p className="text-sm text-muted">
              Include a short summary of what you need, the systems involved, and any constraints we should know about.
            </p>

            <a
              href={`mailto:${emailAddress}`}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-medium text-primary-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              Email us
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4.75 10H15.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M10 4.75L15.25 10L10 15.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactHero;
