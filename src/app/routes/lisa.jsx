import { useEffect, useLayoutEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Footer, Navigation } from '@components/ui';
import AnimatedGradient from '@components/ui/animated-gradient';
import ContactModalLink from '@components/ui/contact-modal-link';
import ProductHeroVideo from '@components/ui/product-hero-video';

const EASE = [0.16, 1, 0.3, 1];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.75, delay, ease: EASE },
});

const LisaIcon = ({ name }) => {
  const paths = {
    document: <><path d="M6 3h9l3 3v15H6zM15 3v4h4M9 12h6M9 16h5" /></>,
    search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5M7 10h6M10 7v6" /></>,
    organize: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    draft: <><path d="M5 3h10l4 4v14H5zM15 3v5h4M8 13h8M8 17h5" /><path d="m14 11 5-5 2 2-5 5-3 1 1-3Z" /></>,
    research: <><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5M8 11h6M11 8v6" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] ?? paths.document}</svg>;
};

const LisaHero = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section className="lisa-hero">
      <ProductHeroVideo
        src="/images/videosProducts/lisa_pr4.mp4"
        poster="/images/products/heropageImages/LISA.png"
        overlayClassName="lisa-video-overlay"
      />
      <div className="lisa-hero-grid" aria-hidden="true" />
      <div className="lisa-hero-shell">
        <motion.div className="lisa-hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease: EASE }}>
          <p className="lisa-eyebrow">LISA / Legal AI Assistant</p>
          <h1><span>Meet LISA.</span><strong>Your Intelligent<br />Legal Assistant.</strong></h1>
          <p className="lisa-hero-lede">LISA helps legal professionals review documents, uncover important information, research legal questions, organize case details, and prepare clear legal drafts with AI-powered intelligence.</p>
          <div className="lisa-hero-actions">
            <a className="lisa-primary-action" href="#lisa-introducing">Explore LISA <span>↓</span></a>
            <a className="lisa-secondary-action" href="#lisa-workflow">See How It Works <span>↗</span></a>
          </div>
        </motion.div>
        <motion.div className="lisa-hero-visual" initial={reduceMotion ? false : { opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.12, ease: EASE }}>
          <div className="lisa-hero-glow" />
          <div className="lisa-document-shell">
            <div className="lisa-document-top"><span>Compliance Document Case</span><i /><i /></div>
            <div className="lisa-document-layout">
              <aside><strong>LISA</strong><span className="active">Assistant</span><span>Files</span><span>Tabular Reviews</span><span>Editor</span><span>Intake</span></aside>
              <div className="lisa-document-workspace">
                <div className="lisa-document-breadcrumb">Compliance Document Case / Assistant</div>
                <div className="lisa-document-chat">
                  <span className="lisa-document-kicker">Matter overview</span>
                  <h3>How can I help?</h3>
                  <div className="lisa-prompt-row">Summarize the case vault <span>Search case law</span></div>
                </div>
                <div className="lisa-document-input">What would you like to know?<span>↑</span></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Problem = () => (
  <section className="lisa-section lisa-problem">
    <div className="lisa-shell">
      <motion.header className="lisa-section-heading" {...reveal()}>
        <p className="lisa-eyebrow">The Complexity of Legal Work</p>
        <h2>Legal Work Demands<br />More Than Manual Effort.</h2>
      </motion.header>
      <div className="lisa-problem-layout">
        <div className="lisa-document-stack" aria-hidden="true">
          {[0, 1, 2, 3].map((item) => <div key={item} className={`lisa-stack-sheet lisa-stack-sheet-${item}`}><i /><i /><i /></div>)}
        </div>
        <motion.div className="lisa-problem-copy" {...reveal(0.08)}>
          {[
            'Large volumes of case documents',
            'Time-consuming document reviews',
            'Difficulty identifying important facts',
            'Repetitive legal research',
            'Complex information scattered across files',
            'Drafting and organizing case materials',
          ].map((item) => <p key={item}><span />{item}</p>)}
        </motion.div>
      </div>
    </div>
  </section>
);

const Introducing = () => (
  <section className="lisa-section lisa-introducing" id="lisa-introducing">
    <div className="lisa-shell">
      <motion.header className="lisa-section-heading lisa-heading-left" {...reveal()}>
        <p className="lisa-eyebrow">Introducing LISA</p>
        <h2 className="lisa-centered-heading">One Intelligent Assistant.<br />A More Organized Legal Workflow.</h2>
        <p>LISA is designed to support legal professionals throughout their work.</p>
      </motion.header>
      <div className="lisa-introducing-layout">
        <motion.div className="lisa-interface-frame" {...reveal(0.08)}>
          <div className="lisa-interface-chrome"><span /><span /><span /><b>Compliance Document Case</b></div>
          <div className="lisa-interface-body">
            <aside><strong>LISA</strong><p>Assistant</p><p>Files</p><p>Tabular Reviews</p><p>Editor</p><p>Intake</p></aside>
            <div className="lisa-interface-work">
              <div className="lisa-interface-toolbar"><span>Assistant</span><b>New chat</b></div>
              <h3>How can I help?</h3>
              <div className="lisa-interface-prompts"><span>Summarize the case vault</span><span>Search recent case law</span><span>Draft a document</span></div>
            </div>
            <div className="lisa-interface-detail"><span>Important details</span><p>Key parties</p><p>Case dates</p><p>Review items</p></div>
          </div>
        </motion.div>
        <motion.div className="lisa-support-list" {...reveal(0.16)}>
          {[
            'Review case documents',
            'Identify important facts and details',
            'Organize legal information',
            'Research legal questions',
            'Assist with legal drafting',
            'Support a structured workflow',
          ].map((item, index) => <p key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</p>)}
        </motion.div>
      </div>
    </div>
  </section>
);

const DocumentIntelligence = () => (
  <section className="lisa-section lisa-document-intelligence">
    <div className="lisa-shell lisa-document-intelligence-layout">
      <motion.div className="lisa-document-view" {...reveal()}>
        <div className="lisa-document-view-head"><span>Contract Review.pdf</span><i /></div>
        <p className="lisa-document-title">Compliance Document Review</p>
        <p>The parties agree to maintain appropriate information controls and review obligations.</p>
        <p><mark>Material obligations</mark> identified for structured review.</p>
        <p>Key details may require further verification against the matter record.</p>
      </motion.div>
      <motion.div className="lisa-document-result" {...reveal(0.1)}>
        <p className="lisa-eyebrow">Document Intelligence</p>
        <h2>Understand More From Every Document.</h2>
        <div><span>Important information</span><p>Relevant provisions, dates and parties are organized for review.</p></div>
        <div><span>Structured result</span><p>A clean summary is kept alongside the source document.</p></div>
      </motion.div>
    </div>
  </section>
);

const modules = [
  { title: 'Assistant', icon: 'document', text: 'Ask matter questions and work from the connected case record.' },
  { title: 'Files', icon: 'document', text: 'Manage and review documents within the matter workspace.' },
  { title: 'Tabular Reviews', icon: 'organize', text: 'Structure important findings into clear review tables.' },
  { title: 'Editor', icon: 'draft', text: 'Prepare and refine legal drafts in the matter workflow.' },
  { title: 'Intake', icon: 'document', text: 'Capture and organize matter intake information.' },
];

const Modules = () => (
  <section className="lisa-section lisa-modules">
    <div className="lisa-shell">
      <motion.header className="lisa-section-heading" {...reveal()}><p className="lisa-eyebrow">LISA Modules</p><h2>The Work Moves<br />Within One Workspace.</h2></motion.header>
      <div className="lisa-module-list">
        {modules.map((module, index) => (
          <motion.article key={module.title} {...reveal(index * 0.05)}>
            <div className="lisa-module-icon"><LisaIcon name={module.icon} /></div>
            <div><span>{String(index + 1).padStart(2, '0')}</span><h3>{module.title}</h3><p>{module.text}</p></div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const Insight = () => (
  <section className="lisa-section lisa-insight">
    <div className="lisa-shell lisa-insight-layout">
      <motion.div {...reveal()}><p className="lisa-eyebrow">From Information to Insight</p><h2>Turn Complex Legal Information Into Clarity.</h2></motion.div>
      <motion.div className="lisa-insight-interface" {...reveal(0.08)}>
        <div className="lisa-insight-source"><span>Scattered information</span>{['Matter note', 'Case document', 'Email thread', 'Research source'].map((item) => <p key={item}>{item}</p>)}</div>
        <div className="lisa-insight-bridge" aria-hidden="true"><i /><i /><i /></div>
        <div className="lisa-insight-result"><span>Organized workspace</span><p><strong>Important facts</strong><i /></p><p><strong>Key details</strong><i /></p><p><strong>Review summary</strong><i /></p></div>
      </motion.div>
    </div>
  </section>
);

const Workflow = () => (
  <section className="lisa-section lisa-workflow" id="lisa-workflow">
    <div className="lisa-shell">
      <motion.header className="lisa-section-heading" {...reveal()}><p className="lisa-eyebrow">The LISA Workflow</p><h2 className="lisa-centered-heading">A More Intelligent<br />Way to Work.</h2></motion.header>
      <div className="lisa-workflow-track">
        {[
          ['Upload or Provide Documents', 'Bring matter documents into the workspace.'],
          ['Review Information', 'Move through the connected case record.'],
          ['Identify Key Details', 'Surface facts and important provisions.'],
          ['Research', 'Explore legal questions in the matter context.'],
          ['Prepare a Draft', 'Use organized context to assist drafting.'],
        ].map(([title, detail], index) => (
          <motion.article key={title} {...reveal(index * 0.07)}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{detail}</p></motion.article>
        ))}
      </div>
    </div>
  </section>
);

const Foundation = () => (
  <section className="lisa-section lisa-foundation">
    <div className="lisa-shell lisa-foundation-layout">
      <motion.div {...reveal()}><p className="lisa-eyebrow">Built on the Aequitas AI Foundation</p><h2>Intelligence Built for Professional Workflows.</h2><p>AI-assisted legal workflows, structured information processing, professional productivity and practical document interaction.</p></motion.div>
      <motion.div className="lisa-foundation-layers" {...reveal(0.1)} aria-hidden="true">{[0, 1, 2, 3].map((item) => <i key={item} />)}<strong>COUNCILGPT<br />OS</strong></motion.div>
    </div>
  </section>
);

const Outcomes = () => (
  <section className="lisa-section lisa-outcomes">
    <div className="lisa-shell">
      <motion.header className="lisa-section-heading" {...reveal()}><p className="lisa-eyebrow">Professional Outcomes</p><h2>Spend Less Time Managing Information.<br />Focus More on Legal Work.</h2></motion.header>
      <div className="lisa-outcome-grid">
        {['Simplify document review', 'Organize important information', 'Support legal research', 'Assist with drafting', 'Improve workflow clarity', 'Reduce repetitive manual effort'].map((item, index) => (
          <motion.article key={item} {...reveal((index % 3) * 0.05)}><span>{String(index + 1).padStart(2, '0')}</span><h3>{item}</h3></motion.article>
        ))}
      </div>
    </div>
  </section>
);

const FinalCta = () => {
  const reduceMotion = useReducedMotion();
  return (
  <section className="lisa-final-cta">
    <div className="product-cta-gradient" aria-hidden="true">
      <AnimatedGradient
        config={{ preset: 'custom', color1: '#080706', color2: '#ad4044', color3: '#d8575b', rotation: -35, proportion: 30, scale: 0.5, speed: reduceMotion ? 0 : 18, distortion: 6, swirl: 55, swirlIterations: 8, softness: 100, offset: -200, shape: 'Edge', shapeSize: 40 }}
        noise={{ opacity: 0.12, scale: 1 }}
      />
    </div>
    <motion.div {...reveal()}><p className="lisa-eyebrow">A More Intelligent Legal Workflow</p><h2 className="lisa-centered-heading">Experience a More Intelligent Legal Workflow.</h2><p>Discover how LISA can support your legal work with AI-powered document intelligence and workflow assistance.</p><div className="lisa-final-actions"><a className="lisa-primary-action" href="#lisa-introducing">Explore LISA</a><ContactModalLink className="lisa-secondary-action">Contact Aequitas AI</ContactModalLink></div></motion.div>
  </section>
  );
};

const LisaPage = () => {
  useLayoutEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }, []);
  useEffect(() => { document.title = 'LISA — Legal AI Assistant | Aequitas AI'; }, []);
  return (
    <div className="site-lisa-page site-product-page min-h-screen">
      <Navigation /><main><LisaHero /><Problem /><Introducing /><Modules /><DocumentIntelligence /><Insight /><Workflow /><Foundation /><Outcomes /><FinalCta /></main><Footer />
    </div>
  );
};

export default LisaPage;
