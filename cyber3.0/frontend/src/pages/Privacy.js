export default function Privacy() {
  const updated = 'July 2026';
  return (
    <div className="section">
      <div className="container-narrow">
        <span className="section-eyebrow">Legal</span>
        <h1 className="section-title" style={{marginBottom: 8}}>Privacy Policy</h1>
        <p style={{color:'var(--gray)', marginBottom: 40}}>Last updated: {updated}</p>

        {[
          {
            h: '1. Who We Are',
            p: `CyberEveryware Ltd ("CyberEveryware", "we", "us", "our") is a company registered in Kenya and operating the CyberEveryware online learning platform at cybereveryware.com. We are registered as a Data Controller with the Office of the Data Protection Commissioner (ODPC) of Kenya under the Data Protection Act 2019 (DPA 2019).`
          },
          {
            h: '2. What Personal Data We Collect',
            p: `We collect: (a) Account data — full name, email address, and optionally your organization name, provided when you register. (b) Usage data — course enrollment records, lesson completion progress, quiz attempt results, and certificate records. (c) Technical data — IP address, browser type, and access timestamps for security and audit purposes. We do not collect payment card data. We do not collect special categories of sensitive personal data such as health or biometric data unless you volunteer it within a capstone submission.`
          },
          {
            h: '3. Lawful Basis for Processing',
            p: `We process your personal data under the following lawful bases as defined by the DPA 2019: (a) Contract — processing your account data is necessary to provide you with access to our platform and courses. (b) Legitimate interests — processing usage and technical data to maintain platform security, detect fraud, and improve our services. (c) Consent — where you have provided explicit consent for any additional optional processing.`
          },
          {
            h: '4. How We Use Your Data',
            p: `We use your data to: create and manage your learner account; track and display your learning progress; issue certificates upon course completion; maintain platform security and audit logs; communicate with you regarding your account; and comply with our legal obligations.`
          },
          {
            h: '5. Data Sharing',
            p: `We do not sell your personal data. We do not share your data with third parties for commercial purposes. We may share data with: technical service providers who process data on our behalf under binding data processing agreements; regulatory authorities such as the ODPC where legally required; and law enforcement where required by court order or applicable law.`
          },
          {
            h: '6. Data Retention',
            p: `We retain your account data for as long as your account remains active plus 7 years thereafter to comply with applicable legal obligations. Audit log data is retained for 3 years. You may request deletion of your account at any time (see Section 8).`
          },
          {
            h: '7. Security',
            p: `We implement appropriate technical and organizational measures to protect your personal data, including: bcrypt password hashing; JWT-based authentication with short-lived access tokens; HttpOnly, SameSite cookie flags; TLS encryption in transit; rate limiting and input validation; and audit logging of authentication events.`
          },
          {
            h: '8. Your Rights Under DPA 2019',
            p: `You have the right to: (a) Access — request a copy of the personal data we hold about you. (b) Rectification — request correction of inaccurate data. (c) Erasure — request deletion of your personal data, subject to our legal retention obligations. (d) Objection — object to certain processing activities. (e) Restriction — request that we restrict processing in certain circumstances. To exercise any right, email: privacy@cybereveryware.com. We will respond within 21 days.`
          },
          {
            h: '9. Breach Notification',
            p: `In the event of a personal data breach that poses a risk to your rights and freedoms, we will notify the ODPC within 72 hours of becoming aware. Where required, we will also notify affected individuals without undue delay.`
          },
          {
            h: '10. Cookies',
            p: `We use one strictly necessary cookie (refresh_token) to maintain your authenticated session. This cookie is HttpOnly and SameSite=Strict. It cannot be accessed by JavaScript. We do not use advertising cookies or third-party tracking cookies.`
          },
          {
            h: '11. Cross-Border Transfers',
            p: `Your data is processed and stored within Kenya or in jurisdictions with adequate data protection as recognized under the DPA 2019. We do not transfer your data to countries without adequate protections without your explicit consent or appropriate safeguards.`
          },
          {
            h: '12. Contact',
            p: `Data Controller: CyberEveryware Ltd. Email: privacy@cybereveryware.com. ODPC Registration: [Registration number upon completion of ODPC registration process]. To raise a concern about how we process your data, you may also contact the Office of the Data Protection Commissioner directly at www.odpc.go.ke.`
          },
        ].map(({ h, p }) => (
          <div key={h} style={{marginBottom: 32}}>
            <h2 style={{fontFamily:'var(--font-display)', fontSize:'1.05rem', fontWeight:600, marginBottom: 10, color:'var(--white)'}}>{h}</h2>
            <p style={{color:'var(--gray-light)', lineHeight: 1.8, fontSize:'0.95rem'}}>{p}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
