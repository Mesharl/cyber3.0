import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <section className="section">
        <div className="container-narrow">
          <span className="section-eyebrow">About CyberEveryware</span>
          <h1 className="section-title" style={{marginBottom: 24}}>Our Mission</h1>
          <p className="about-lead">
            CyberEveryware exists to close the cybersecurity knowledge gap for civil society organizations operating across Africa — one organization, one community, and one individual at a time.
          </p>

          <div className="divider"></div>

          <div className="about-section">
            <h2 className="about-h2">Why We Exist</h2>
            <p>Non-Governmental Organizations and civil society groups hold some of the most sensitive data in the world: beneficiary health records, financial transactions, location data of vulnerable individuals, and donor information. Yet the vast majority of these organizations lack the resources, staff, and knowledge to adequately protect it.</p>
            <p>CyberEveryware was founded to address this gap — providing professional, practical, and accessible cybersecurity education specifically designed for NGO managers, operations leaders, IT generalists, volunteers, and board members.</p>
          </div>

          <div className="about-section">
            <h2 className="about-h2">Our Approach</h2>
            <p>We structure our curriculum around two globally recognized frameworks: the <strong>Kenya Data Protection Act (DPA) 2019</strong> as the primary regulatory anchor for organizations operating in Kenya, and the <strong>NIST Cybersecurity Framework 2.0</strong> as the practical implementation backbone.</p>
            <p>Our courses require no prior cybersecurity background. Content is written for practitioners — people with real responsibilities in real organizations — not for technology specialists.</p>
          </div>

          <div className="about-section">
            <h2 className="about-h2">Data Protection Commitment</h2>
            <p>CyberEveryware is committed to processing all personal data in full compliance with the Kenya Data Protection Act 2019. We are registered with the Office of the Data Protection Commissioner (ODPC). We collect only what is necessary, retain it only for as long as required, and never sell or share learner data with third parties for commercial purposes.</p>
            <Link to="/privacy" style={{color:'var(--red-light)', fontSize:'0.9rem'}}>Read our full Privacy Policy</Link>
          </div>

          <div className="cta-box" style={{marginTop: 48}}>
            <div className="cta-accent"></div>
            <h2 className="cta-title">Start Learning Today</h2>
            <p className="cta-desc">All courses are free. No prerequisites. No excuses.</p>
            <Link to="/register" className="btn btn-primary">Create Your Free Account</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
