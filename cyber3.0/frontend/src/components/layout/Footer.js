import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={logo} alt="CyberEveryware" className="footer-logo" />
            <p className="footer-tagline">One organization, one community, and one individual at a time.</p>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <Link to="/catalog">Course Catalog</Link>
            <Link to="/student-dashboard">Student Dashboard</Link>
            <Link to="/instructor-dashboard">Instructor Dashboard</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
          <div className="footer-col">
            <h4>Compliance</h4>
            <span>Kenya DPA 2019</span>
            <span>NIST CSF 2.0</span>
            <span>GDPR-aligned</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} CyberEveryware Ltd. All rights reserved.</p>
          <p className="footer-reg">Registered in Kenya. All data processed in accordance with the Data Protection Act 2019.</p>
        </div>
      </div>
    </footer>
  );
}
