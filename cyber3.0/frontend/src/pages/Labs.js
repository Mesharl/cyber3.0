import FeaturePage from './FeaturePage';

export default function Labs() {
  return (
    <FeaturePage
      eyebrow="Hands-on learning"
      title="Virtual Cyber Labs"
      description="Practice in safe, realistic environments that let learners test responses, evaluate risk and build confidence."
      highlights={[
        'Interactive exercises in secure sandboxed spaces',
        'Scenario-based investigation and response practice',
        'Supports practical understanding beyond theory',
        'Ideal for learners building real-world readiness'
      ]}
      stats={[
        { value: 'Hands-on', label: 'Scenario labs' },
        { value: 'Safe', label: 'Sandboxed practice' },
        { value: 'Realistic', label: 'Response drills' }
      ]}
      ctaLabel="Explore labs"
      ctaTo="/courses"
      badge="Practice environment"
    />
  );
}
