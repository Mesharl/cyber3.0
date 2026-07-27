import FeaturePage from './FeaturePage';

export default function Career() {
  return (
    <FeaturePage
      eyebrow="Career growth"
      title="Career Portal"
      description="Support professional growth with development pathways, recognized achievements and next-step opportunities in the cyber field."
      highlights={[
        'Map your growth into cybersecurity roles',
        'Showcase certificates and verified skills',
        'Discover career guidance and next steps',
        'Build confidence with milestone-based learning'
      ]}
      stats={[
        { value: 'Roles', label: 'Career pathways' },
        { value: 'Verified', label: 'Professional skills' },
        { value: 'Growth', label: 'Momentum' }
      ]}
      ctaLabel="Explore careers"
      ctaTo="/courses"
      badge="Professional hub"
    />
  );
}
