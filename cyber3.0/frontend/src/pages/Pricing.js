import FeaturePage from './FeaturePage';

export default function Pricing() {
  return (
    <FeaturePage
      eyebrow="Plans"
      title="Pricing"
      description="Flexible access for individuals, nonprofits and institutions that need practical cyber training without unnecessary complexity."
      highlights={[
        'Free public learning content for all users',
        'Premium training pathways for organizations',
        'Enterprise onboarding and custom reports',
        'Secure access, certificates and support included'
      ]}
      stats={[
        { value: 'Free', label: 'Starter access' },
        { value: 'Custom', label: 'Enterprise pricing' },
        { value: '100%', label: 'No hidden fees' }
      ]}
      ctaLabel="Talk to sales"
      ctaTo="/contact"
      badge="Flexible plans"
    />
  );
}
