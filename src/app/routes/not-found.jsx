import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navigation, Footer } from '@components/ui';

function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page not found — Aequitas AI';
  }, []);

  return (
    <div className="site-contact-page min-h-screen bg-canvas text-ink">
      <Navigation />
      <section className="contact-page-hero py-28">
        <div className="mx-auto max-w-xl px-5 text-center">
          <h1 className="text-4xl font-medium tracking-tight">Page not found</h1>
          <p className="mt-4 text-muted">That address does not match anything on this site.</p>
          <Link to="/" className="mt-8 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-ink">
            Go to the home page
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default NotFoundPage;
