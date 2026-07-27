import FeaturePage from './FeaturePage';

export default function AdminDashboard() {
  return (
    <FeaturePage
      eyebrow="Administration"
      title="Admin Dashboard"
      description="Oversee users, certificates, course health and platform operations from a secure administrative control center."
      highlights={[
        'Manage learner accounts and access roles',
        'Review analytics, certificates and platform activity',
        'Control content publishing and course availability',
        'Monitor health and compliance reporting'
      ]}
      stats={[
        { value: '1,240', label: 'Managed users' },
        { value: '18', label: 'Published courses' },
        { value: '99.2%', label: 'System stability' }
      ]}
      ctaLabel="View admin tools"
      ctaTo="/admin"
      badge="Control center"
    />
  );
}
