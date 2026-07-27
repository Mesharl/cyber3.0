import FeaturePage from './FeaturePage';

export default function OrganizationDashboard() {
  return (
    <FeaturePage
      eyebrow="Organization experience"
      title="Organization Dashboard"
      description="Bring security learning, policy awareness and workforce readiness together with a control center built for enterprise and NGO teams alike."
      highlights={[
        'Track organization-wide training adoption',
        'Align programs with NIST and DPA requirements',
        'Support multiple departments with role-specific learning',
        'Make compliance and assurance visible to leadership'
      ]}
      stats={[
        { value: '12', label: 'Departments onboarded' },
        { value: '94%', label: 'Policy completion' },
        { value: '3', label: 'Compliance views' }
      ]}
      ctaLabel="Review capabilities"
      ctaTo="/documentation"
      badge="Enterprise hub"
    />
  );
}
