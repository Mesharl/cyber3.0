import FeaturePage from './FeaturePage';

export default function Blog() {
  return (
    <FeaturePage
      eyebrow="Insights"
      title="Blog"
      description="Read practical commentary on cybersecurity awareness, digital safety and the realities facing mission-driven teams in Africa."
      highlights={[
        'Thought leadership on cyber resilience',
        'Stories from real-world learning experiences',
        'Practical security tips for teams and leaders',
        'Guidance for nonprofit and public sector organizations'
      ]}
      stats={[
        { value: 'Weekly', label: 'Fresh articles' },
        { value: 'Topics', label: 'Cyber and compliance' },
        { value: 'Community', label: 'Driven content' }
      ]}
      ctaLabel="Read updates"
      ctaTo="/about"
      badge="Community insights"
    />
  );
}
