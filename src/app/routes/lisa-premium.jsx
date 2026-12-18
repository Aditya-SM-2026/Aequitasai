import PremiumProductPage from '@features/products/premium-product-page';

const config = {
  id: 'lisa',
  name: 'LISA',
  titleTag: 'AI Assistant for Legal Professionals',
  eyebrow: 'LISA / Legal AI',
  heading: ['Research the Matter.', 'Ground Every Answer.', 'Draft with Confidence.'],
  highlightIndex: 2,
  lede: 'LISA is a case-bound legal AI assistant for research, document review, extraction and drafting grounded in the matter record.',
  demoLabel: 'Request a Demo',
  microcopy: 'Matter-bound context. Reviewable work. Attorney-led judgment.',
  image: '/images/products/heropageImages/LISA.png',
  video: '/images/videosProducts/lisa_pr4.mp4',
  imageAlt: 'LISA legal AI scales and document illustration',
  heroPanels: [{ label: 'Matter context', value: 'Case-bound' }, { label: 'Work product', value: 'Reviewable' }],
  valueEyebrow: 'Legal Work, Reimagined',
  valueHeading: 'One Intelligent Workspace for the Matter.',
  valueDescription: 'Keep research, review and drafting connected to the actual facts and documents of each case.',
  values: [
    { icon: 'document', title: 'Matter-Grounded Review', description: 'Anchor answers and work product to the selected matter record.' },
    { icon: 'search', title: 'Faster Research', description: 'Search, extract and synthesize matter documents and relevant sources.' },
    { icon: 'shield', title: 'Controlled Legal Output', description: 'Keep attorney review and data boundaries at the center of every workflow.' },
  ],
  capabilitiesEyebrow: 'What LISA Enables',
  capabilitiesHeading: 'Case-Bound Intelligence for Legal Teams.',
  capabilities: [
    { icon: 'document', title: 'Matter Workspace', description: 'Keep documents, notes and work tied to the active matter.' },
    { icon: 'search', title: 'Document Research', description: 'Search and analyze the matter record with traceable context.' },
    { icon: 'layers', title: 'Structured Extraction', description: 'Turn documents into reviewable fields and repeatable summaries.' },
    { icon: 'document', title: 'Legal Drafting', description: 'Create work product shaped around firm templates and matter facts.' },
    { icon: 'team', title: 'Voice & Intake', description: 'Capture and structure legal intake and matter notes.' },
    { icon: 'shield', title: 'Human Review', description: 'Preserve attorney oversight, approval and professional judgment.' },
  ],
  workflowEyebrow: 'The Legal AI Workflow',
  workflowHeading: 'From Matter Record to Reviewable Work.',
  workflow: [
    { icon: 'document', title: 'Bind the Matter', description: 'Select the matter and establish its controlled record.' },
    { icon: 'layers', title: 'Load the Record', description: 'Connect documents, notes and firm knowledge.' },
    { icon: 'search', title: 'Research & Analyze', description: 'Extract facts, sources and matter-specific insights.' },
    { icon: 'shield', title: 'Review & Draft', description: 'Create work product for attorney review and revision.' },
  ],
  outcome: 'Grounded research. Faster review. Defensible work.',
  outcomesHeading: 'Legal Work. Better Connected.',
  outcomesSubheading: 'Research. Review. Draft.',
  outcomes: [
    { title: 'Matter-Grounded Answers', description: 'Keep analysis tied to documents and facts from the active case.' },
    { title: 'Faster Document Review', description: 'Reduce time spent extracting and checking large matter records.' },
    { title: 'Attorney-Led Output', description: 'Produce reviewable work while preserving professional judgment.' },
  ],
  ctaEyebrow: 'Move Legal Work Forward',
  ctaHeading: 'Bring the Matter Record to Every Legal Workflow.',
  ctaDescription: 'Explore case-bound legal AI powered by CouncilGPT OS.',
  ctaPrimary: 'Request a Walkthrough',
};

const LisaPremiumPage = () => <PremiumProductPage config={config} />;
export default LisaPremiumPage;
