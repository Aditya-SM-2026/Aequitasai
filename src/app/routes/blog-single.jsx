import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navigation, Footer } from '@components/ui';
import { getRouteByName } from '@app/router';

function BlogSinglePage() {
  useEffect(() => {
    document.title = 'Notes — Aequitas AI';
  }, []);

  return (
    <div className="site-note-empty-page min-h-screen bg-canvas text-ink">
      <Navigation />
      <section className="note-empty-state py-24 text-center sm:py-32">
        <div className="mx-auto max-w-lg px-5 sm:px-6">
          <h1 className="text-3xl font-medium tracking-tight text-ink">Nothing published here yet.</h1>
          <p className="mt-4 text-muted">
            We're writing about UtiliQ, ALITA, and LISA as they mature. Check back soon.
          </p>
          <Link
            to={getRouteByName('blog')}
            className="mt-8 inline-flex items-center justify-center rounded-md border border-border px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-primary/50"
          >
            Back to Notes
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default BlogSinglePage;
