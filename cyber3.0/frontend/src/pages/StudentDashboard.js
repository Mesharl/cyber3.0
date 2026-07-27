import FeaturePage from './FeaturePage';

export default function StudentDashboard() {
  return (
    <FeaturePage
      eyebrow="Student experience"
      title="Student Dashboard"
      description="A focused workspace for lessons, quizzes, certificates and daily progress tracking so learners can stay motivated throughout their journey."
      highlights={[
        'Track lessons, quizzes and exams in one place',
        'Receive achievement nudges and certificate milestones',
        'Follow progress with XP, badges and leaderboards',
        'Jump back into the next lesson instantly'
      ]}
      stats={[
        { value: '24', label: 'Lessons completed' },
        { value: '92%', label: 'Course progress' },
        { value: '3', label: 'Badges earned' }
      ]}
      ctaLabel="Open dashboard"
      ctaTo="/dashboard"
      badge="Learner hub"
    />
  );
}
