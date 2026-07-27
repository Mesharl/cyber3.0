import FeaturePage from './FeaturePage';

export default function Support() {
  return (
    <FeaturePage
      eyebrow="Support"
      title="Support"
      description="Whether you need help with login, course content or team rollout, the support experience is designed to keep learners moving forward."
      highlights={[
        'Help with account access and password reset',
        'Course navigation and certification guidance',
        'Implementation support for organizations',
        'Priority assistance for enterprise and partner users'
      ]}
      stats={[
        { value: '1:1', label: 'Onboarding help' },
        { value: 'Live', label: 'Priority support' },
        { value: 'Fast', label: 'Issue resolution' }
      ]}
      ctaLabel="Ask for help"
      ctaTo="/contact"
      badge="Help center"
    />
  );
}
