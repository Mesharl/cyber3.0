import { Link } from 'react-router-dom';
import FeaturePage from './FeaturePage';

export default function Auth() {
  return (
    <FeaturePage
      eyebrow="Access"
      title="Authentication"
      description="Secure sign-in, role-aware access and flexible account experiences built for learners, instructors and administrators alike."
      highlights={[
        'Secure login and recovery flow',
        'Role-based access control across user types',
        'Protected routes and account-aware navigation',
        'Trusted onboarding for organizations and teams'
      ]}
      stats={[
        { value: 'Secure', label: 'Login experience' },
        { value: 'RBAC', label: 'Role-based access' },
        { value: 'Protected', label: 'User journeys' }
      ]}
      ctaLabel="Open auth flow"
      ctaTo="/login"
      badge="Security"
    />
  );
}
