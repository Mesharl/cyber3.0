import FeaturePage from './FeaturePage';

export default function Community() {
  return (
    <FeaturePage
      eyebrow="Community"
      title="Community Forum"
      description="Create a collaborative space where learners, mentors and practitioners exchange ideas, ask questions and build confidence together."
      highlights={[
        'Share questions and peer insights',
        'Join discussion threads by topic',
        'Celebrate milestones and wins together',
        'Build a trusted learning network'
      ]}
      stats={[
        { value: 'Live', label: 'Peer discussions' },
        { value: 'Shared', label: 'Knowledge exchange' },
        { value: 'Trusted', label: 'Community support' }
      ]}
      ctaLabel="Join community"
      ctaTo="/about"
      badge="Peer network"
    />
  );
}
