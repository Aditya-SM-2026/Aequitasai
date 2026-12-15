import { useEffect } from 'react';
import { Navigation, Footer } from '@components/ui';
import Reveal from '@components/ui/reveal';
import ContactModalLink from '@components/ui/contact-modal-link';

function BlogPage() {
  useEffect(() => {
    document.title = 'Notes — Aequitas AI';
  }, []);

  return (
    <div className="site-notes-page min-h-screen bg-canvas text-ink">
      <Navigation />

      <section className="notes-hero relative overflow-hidden py-24 sm:py-32">
        <div className="grid-veil pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-2xl px-5 text-center sm:px-6">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-wide text-faint">Notes</span>
            <h1 className="mt-4 text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              Writing is coming — the products came first.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              We'd rather ship real architecture than a content calendar. Once UtiliQ, ALITA,
              and LISA are further along, this is where we'll write about how they're built.
            </p>
            <ContactModalLink
              className="mt-8 inline-flex items-center justify-center rounded-md border border-border px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-primary/50"
            >
              Get in touch instead
            </ContactModalLink>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default BlogPage;
