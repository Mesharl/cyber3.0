import FeaturePage from './FeaturePage';

export default function AI() {
  return (
    <FeaturePage
      eyebrow="AI learning companion"
      title="AI Tutor"
      description="Provide learners with guidance, explanations and next-step recommendations tailored to their pace and progress."
      highlights={[
        'Personalized guidance for each learners journey',
        'Explain concepts in simple language and examples',
        'Recommend relevant lessons and practice areas',
        'Supports learning continuity and confidence'
      ]}
      stats={[
        { value: 'Adaptive', label: 'Learning support' },
        { value: 'Guided', label: 'Recommendations' },
        { value: 'Always on', label: 'Study companion' }
      ]}
      ctaLabel="Meet the tutor"
      ctaTo="/courses"
      badge="Smart support"
    />
  );
}
