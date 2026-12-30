import PremiumProductPage from '@features/products/premium-product-page';

const config = {
  id: 'beacon',
  name: 'Beacon',
  titleTag: 'Advanced Therapy Logistics',
  eyebrow: 'Beacon / Advanced Therapy Logistics',
  heading: ['Coordinate Therapy.', 'Protect Every Chain.', 'From Collection to Infusion.'],
  highlightIndex: 2,
  lede: 'Beacon orchestrates advanced therapy logistics across collection, manufacturing, transport, treatment and infusion.',
  demoLabel: 'Request a Demo',
  microcopy: 'Patient-centered orchestration. Visible custody. Controlled delivery.',
  image: '/images/products/heropageImages/beacon.png',
  heroImage: '/images/products/heropageImages/beacon-hero.png',
  video: '/images/videosProducts/beacon_pr3.mp4',
  imageAlt: 'Beacon advanced therapy logistics vial and cellular illustration',
  heroPanels: [{ label: 'Chain of custody', value: 'Verified' }, { label: 'Patient journey', value: 'Orchestrated' }],
  valueEyebrow: 'Therapy Logistics, Reimagined',
  valueHeading: 'One Coordinated Path for Complex Therapy.',
  valueDescription: 'Bring patients, providers, manufacturers and logistics teams into one controlled operating flow.',
  values: [
    { icon: 'flow', title: 'End-to-End Visibility', description: 'Track every handoff from collection through delivery and infusion.' },
    { icon: 'shield', title: 'Controlled Custody', description: 'Maintain accountable, auditable chain-of-custody workflows.' },
    { icon: 'team', title: 'Aligned Teams', description: 'Coordinate clinical, manufacturing and logistics stakeholders.' },
  ],
  capabilitiesEyebrow: 'What Beacon Enables',
  capabilitiesHeading: 'Connected Logistics for Advanced Therapies.',
  capabilities: [
    { icon: 'flow', title: 'Patient Journey Orchestration', description: 'Coordinate milestones, dependencies and exceptions across the patient journey.' },
    { icon: 'layers', title: 'Collection & Manufacturing', description: 'Connect collection events to manufacturing and release workflows.' },
    { icon: 'shield', title: 'Chain-of-Custody Controls', description: 'Capture custody, approvals and controlled handoffs.' },
    { icon: 'search', title: 'Exception Management', description: 'Surface delays and operational risks before they disrupt treatment.' },
    { icon: 'document', title: 'Operational Evidence', description: 'Keep documents, status and decisions reviewable.' },
    { icon: 'team', title: 'Stakeholder Coordination', description: 'Give each participant the right view and next action.' },
  ],
  workflowEyebrow: 'The Therapy Logistics Workflow',
  workflowHeading: 'From Collection to Confident Infusion.',
  workflow: [
    { icon: 'team', title: 'Collect', description: 'Initiate and coordinate patient collection events.' },
    { icon: 'layers', title: 'Manufacture', description: 'Track manufacturing milestones and release readiness.' },
    { icon: 'flow', title: 'Transport', description: 'Orchestrate controlled transport and custody transitions.' },
    { icon: 'shield', title: 'Infuse', description: 'Coordinate final readiness and infusion delivery.' },
  ],
  outcome: 'Better visibility. Controlled custody. Patient-centered delivery.',
  outcomesHeading: 'Advanced Therapy Operations. Simplified.',
  outcomesSubheading: 'Orchestrate. Coordinate. Deliver.',
  outcomes: [
    { title: 'Patient-Centered Flow', description: 'Keep the patient journey visible and coordinated.' },
    { title: 'Operational Confidence', description: 'Identify risk and exceptions before they become delays.' },
    { title: 'Controlled Delivery', description: 'Maintain accountable custody and handoffs.' },
  ],
  ctaEyebrow: 'Move Therapy Forward',
  ctaHeading: 'Build a More Connected Advanced Therapy Workflow.',
  ctaDescription: 'Explore intelligent therapy logistics powered by CouncilGPT OS.',
  ctaPrimary: 'Request a Walkthrough',
};

const BeaconPage = () => <PremiumProductPage config={config} />;
export default BeaconPage;
