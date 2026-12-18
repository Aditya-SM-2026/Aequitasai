import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Navigation, Footer } from '@components/ui';

const EASE = [0.16, 1, 0.3, 1];

const CATEGORIES = ['All Posts', 'Legal AI', 'AI Engineering', 'Test Automation', 'Product Updates', 'Industry Insights'];

const ARTICLES = [
  {
    id: 'document-intelligence',
    category: 'Legal AI',
    title: 'From Documents to Decisions: Document Intelligence in Legal AI',
    description: 'How AI extracts, organizes and turns complex legal documents into actionable insights.',
    date: 'Dec 6, 2026',
    readTime: '6 min read',
    image: '/images/blogs/blog_img_2.png',
  },
  {
    id: 'enterprise-agents',
    category: 'AI Engineering',
    title: 'Building Reliable AI Agents for Enterprise Workflows',
    description: 'Key considerations, patterns and lessons from building production-grade AI agents.',
    date: 'Dec 5, 2026',
    readTime: '9 min read',
    image: '/images/blogs/blog_img_3.png',
  },
  {
    id: 'smarter-testing',
    category: 'Test Automation',
    title: 'Smarter Testing with AI: Beyond Script Automation',
    description: 'How AI improves test creation, maintenance and execution for enterprise applications.',
    date: 'Nov 29, 2026',
    readTime: '7 min read',
    image: '/images/blogs/blog_img_4.png',
  },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.24 },
  transition: { duration: 0.72, delay, ease: EASE },
});

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h13M13 7l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 3v4M16 3v4M3 9h18" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const BlogHero = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section className="aeq-blog-hero">
      <div className="aeq-blog-hero-grid" aria-hidden="true" />
      <motion.div className="aeq-blog-hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
        <p>BLOG</p>
        <h1>Ideas, Insights and<br />Updates on Enterprise AI</h1>
        <div>Product updates, deep dives, and perspectives on how AI is transforming legal, engineering, testing and more.</div>
      </motion.div>
      <motion.div className="aeq-blog-hero-art" initial={reduceMotion ? false : { opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.12, ease: EASE }} aria-hidden="true">
        <div className="aeq-blog-glass aeq-blog-glass-back" />
        <div className="aeq-blog-glass aeq-blog-glass-main">
          <span className="aeq-blog-glass-mark">A</span>
          <i /><i />
        </div>
        <div className="aeq-blog-art-line" />
      </motion.div>
    </section>
  );
};

const FeaturedArticle = () => (
  <motion.a href="#featured-article" id="featured-article" className="aeq-blog-featured" {...reveal(0)}>
    <div className="aeq-blog-featured-image">
      <img src="/images/blogs/blog_img_1.png" alt="Courthouse columns at sunset" />
    </div>
    <div className="aeq-blog-featured-copy">
      <span className="aeq-blog-featured-label">Featured</span>
      <h2>How Legal AI is Reshaping Modern Legal Workflows</h2>
      <p>A practical look at how AI assistants like LISA help legal teams review, research, and draft with greater efficiency.</p>
      <div className="aeq-blog-meta">
        <span><CalendarIcon /> Dec 10, 2026</span>
        <span><ClockIcon /> 8 min read</span>
        <b><ArrowIcon /></b>
      </div>
    </div>
  </motion.a>
);

const ArticleCard = ({ article, index }) => (
  <motion.article className="aeq-blog-card" {...reveal(index * 0.06)}>
    <a href={`/blog/${article.id}`} className="aeq-blog-card-image" aria-label={article.title}>
      <img src={article.image} alt="" loading="lazy" />
      <span>{article.category}</span>
    </a>
    <div className="aeq-blog-card-copy">
      <h2><a href={`/blog/${article.id}`}>{article.title}</a></h2>
      <p>{article.description}</p>
      <div className="aeq-blog-meta">
        <span><CalendarIcon /> {article.date}</span>
        <span><ClockIcon /> {article.readTime}</span>
        <a href={`/blog/${article.id}`} aria-label={`Read ${article.title}`}><ArrowIcon /></a>
      </div>
    </div>
  </motion.article>
);

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const submit = (event) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setStatus(valid ? 'Thanks — your email has been recorded locally.' : 'Please enter a valid email address.');
  };

  return (
    <motion.section className="aeq-blog-newsletter" {...reveal(0)}>
      <div className="aeq-blog-newsletter-art" aria-hidden="true"><i /><i /><i /></div>
      <div className="aeq-blog-newsletter-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="5" width="19" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.4" /></svg>
      </div>
      <div className="aeq-blog-newsletter-copy">
        <p>STAY UPDATED</p>
        <h2>Get the latest from Aequitas AI</h2>
        <span>Product updates, insights and practical ideas — delivered to your inbox.</span>
      </div>
      <form onSubmit={submit} noValidate>
        <label className="sr-only" htmlFor="blog-email">Email address</label>
        <input id="blog-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email" />
        <button type="submit">Subscribe <ArrowIcon /></button>
        {status && <small role="status">{status}</small>}
      </form>
    </motion.section>
  );
};

function BlogPage() {
  const [category, setCategory] = useState('All Posts');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    document.title = 'Blog — Aequitas AI';
  }, []);

  const filteredArticles = useMemo(() => ARTICLES.filter((article) => {
    const categoryMatch = category === 'All Posts' || article.category === category;
    const query = search.trim().toLowerCase();
    const searchMatch = !query || `${article.title} ${article.description}`.toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  }), [category, search]);

  return (
    <div className="site-notes-page site-blog-page min-h-screen">
      <Navigation />
      <main>
        <BlogHero />
        <div className="aeq-blog-content">
          <FeaturedArticle />
          <div className="aeq-blog-filter-row">
            <div className="aeq-blog-categories" role="tablist" aria-label="Blog categories">
              {CATEGORIES.map((item) => (
                <button key={item} type="button" role="tab" aria-selected={category === item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)}>
                  {item}
                </button>
              ))}
            </div>
            <label className="aeq-blog-search">
              <SearchIcon />
              <span className="sr-only">Search articles</span>
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search articles" />
            </label>
          </div>
          {filteredArticles.length ? (
            <div className="aeq-blog-grid">
              {filteredArticles.slice(0, visibleCount).map((article, index) => <ArticleCard key={article.id} article={article} index={index} />)}
            </div>
          ) : (
            <p className="aeq-blog-empty">No articles match this category and search.</p>
          )}
          {filteredArticles.length > visibleCount && (
            <button className="aeq-blog-load" type="button" onClick={() => setVisibleCount((count) => count + 3)}>
              Load More Articles <span>⌄</span>
            </button>
          )}
          <Newsletter />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default BlogPage;
