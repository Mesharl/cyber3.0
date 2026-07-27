import FeaturePage from './FeaturePage';

export default function InstructorDashboard() {
  return (
    <FeaturePage
      eyebrow="Instructor experience"
      title="Instructor Dashboard"
      description="Give learners a guided path with course management, analytics and classroom-ready content that makes teaching simpler and more impactful."
      highlights={[
        'Manage lessons, assessments and class progress',
        'See cohort performance at a glance',
        'Deliver targeted interventions and feedback',
        'Coordinate content updates without leaving the platform'
      ]}
      stats={[
        { value: '8', label: 'Active cohorts' },
        { value: '87%', label: 'Completion rate' },
        { value: '14', label: 'Live sessions' }
      ]}
      ctaLabel="Meet the tools"
      ctaTo="/courses"
      badge="Teaching hub"
    />
  );
}
