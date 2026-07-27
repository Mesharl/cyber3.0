import FeaturePage from './FeaturePage';

export default function Exams() {
  return (
    <FeaturePage
      eyebrow="Assessment"
      title="Exams"
      description="Measure readiness with structured assessments that validate understanding, confidence and readiness for real-world cyber challenges."
      highlights={[
        'Timed assessments and evaluation checkpoints',
        'Clear scoring and completion signals',
        'Supports certification and progression',
        'Ideal for self-checking and cohort review'
      ]}
      stats={[
        { value: 'Scored', label: 'Exams' },
        { value: 'Milestone', label: 'Progress checks' },
        { value: 'Verified', label: 'Readiness' }
      ]}
      ctaLabel="See assessments"
      ctaTo="/quiz/1"
      badge="Evaluation"
    />
  );
}
