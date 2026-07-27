import FeaturePage from './FeaturePage';

export default function Contact() {
  return (
    <FeaturePage
      eyebrow="Contact"
      title="Contact"
      description="Reach out for product questions, onboarding support, partnership conversations or enterprise implementation requests."
      highlights={[
        'Support for learners, educators and organizations',
        'Partnership and integration inquiries welcome',
        'Fast response for onboarding and platform questions',
        'Built for mission-driven, security-first teams'
      ]}
      stats={[
        { value: '24h', label: 'Typical response' },
        { value: 'Kenya', label: 'Based in' },
        { value: 'Email', label: 'Primary contact' }
      ]}
      ctaLabel="Get in touch"
      ctaTo="/support"
      badge="Support"
    />
  );
}
