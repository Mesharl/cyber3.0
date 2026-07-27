export default function Terms() {
  return (
    <div className="section">
      <div className="container-narrow">
        <span className="section-eyebrow">Legal</span>
        <h1 className="section-title" style={{marginBottom: 8}}>Terms of Service</h1>
        <p style={{color:'var(--gray)', marginBottom: 40}}>Last updated: July 2026</p>

        {[
          { h: '1. Acceptance', p: 'By creating an account on the CyberEveryware platform, you agree to be bound by these Terms of Service. If you do not agree, do not use the platform.' },
          { h: '2. Eligibility', p: 'You must be at least 16 years of age to use this platform. By registering, you confirm you meet this requirement.' },
          { h: '3. Account Responsibilities', p: 'You are responsible for maintaining the confidentiality of your account credentials. You must notify us immediately at security@cybereveryware.com if you believe your account has been compromised. You may not share your account with others or allow others to access it.' },
          { h: '4. Acceptable Use', p: 'You agree not to: attempt to bypass, disable, or circumvent any security features of the platform; use automated tools to scrape, crawl, or extract platform content; upload or transmit malicious code, spam, or illegal content; impersonate other users or CyberEveryware staff; or use the platform for any unlawful purpose.' },
          { h: '5. Intellectual Property', p: 'All course content, platform design, trademarks, and materials on this platform are the property of CyberEveryware Ltd or its content licensors. You are granted a personal, non-exclusive, non-transferable license to access and use the content for your personal educational purposes only. You may not reproduce, distribute, or create derivative works without express written permission.' },
          { h: '6. Certificates', p: 'Certificates issued by CyberEveryware upon course completion are awarded based on your performance on assessments. They represent completion of our curriculum and are not accredited by any regulatory or government body unless explicitly stated.' },
          { h: '7. Platform Availability', p: 'We aim to maintain platform availability but do not guarantee uninterrupted access. Scheduled maintenance, security updates, or events beyond our control may result in temporary unavailability.' },
          { h: '8. Limitation of Liability', p: 'To the maximum extent permitted by Kenyan law, CyberEveryware shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your use of the platform. Our total liability to you shall not exceed KES 10,000.' },
          { h: '9. Termination', p: 'We reserve the right to suspend or terminate accounts that violate these Terms. You may delete your account at any time by contacting support@cybereveryware.com.' },
          { h: '10. Governing Law', p: 'These Terms are governed by the laws of Kenya. Any disputes shall be subject to the exclusive jurisdiction of the courts of Kenya.' },
          { h: '11. Changes', p: 'We may update these Terms from time to time. We will notify registered users by email of material changes. Continued use of the platform after notification constitutes acceptance of the updated Terms.' },
          { h: '12. Contact', p: 'For questions about these Terms, contact: legal@cybereveryware.com' },
        ].map(({ h, p }) => (
          <div key={h} style={{marginBottom: 28}}>
            <h2 style={{fontFamily:'var(--font-display)', fontSize:'1.05rem', fontWeight:600, marginBottom: 10}}>{h}</h2>
            <p style={{color:'var(--gray-light)', lineHeight: 1.8, fontSize:'0.95rem'}}>{p}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
