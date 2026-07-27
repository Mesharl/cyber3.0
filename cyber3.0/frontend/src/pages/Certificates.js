import FeaturePage from './FeaturePage';

export default function Certificates() {
  return (
    <FeaturePage
      eyebrow="Recognition"
      title="Certificates"
      description="Celebrate achievement with verifiable certificates that recognize effort, progress and mastery across the learning journey."
      highlights={[
        'Issuance after milestones and course completion',
        'Unique verification identifiers',
        'Shareable recognition for learners and organizations',
        'Supports professional credibility and trust'
      ]}
      stats={[
        { value: 'Verified', label: 'Certificates' },
        { value: 'Shareable', label: 'Recognition' },
        { value: 'Trusted', label: 'Proof of achievement' }
      ]}
      ctaLabel="View certificates"
      ctaTo="/dashboard"
      badge="Achievement"
    />
  );
}
