import FeaturePage from './FeaturePage';

export default function Documentation() {
  return (
    <FeaturePage
      eyebrow="Resources"
      title="Documentation"
      description="A practical knowledge base covering onboarding, compliance, labs and platform guidance for every learner and organization."
      highlights={[
        'Step-by-step onboarding and setup guides',
        'Lab instructions and platform walkthroughs',
        'Compliance references for DPA and NIST',
        'Support articles for common learner questions'
      ]}
      stats={[
        { value: '25+', label: 'Guides available' },
        { value: '24/7', label: 'Support access' },
        { value: '4', label: 'Learning paths' }
      ]}
      ctaLabel="Open guides"
      ctaTo="/support"
      badge="Knowledge base"
    />
  );
}
