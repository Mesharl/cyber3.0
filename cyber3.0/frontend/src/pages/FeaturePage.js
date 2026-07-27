import { Link } from 'react-router-dom';
import './PlatformPages.css';

export default function FeaturePage({
  eyebrow,
  title,
  description,
  highlights = [],
  stats = [],
  ctaLabel = 'Explore platform',
  ctaTo = '/courses',
  badge = 'Platform'
}) {
  return (
    <div className="page-shell section">
      <div className="container">
        <div className="page-intro">
          <span className="section-eyebrow">{eyebrow}</span>
          <h1 className="page-title">{title}</h1>
          <p className="page-description">{description}</p>
          <div className="page-actions">
            <Link to={ctaTo} className="btn btn-primary">{ctaLabel}</Link>
            <Link to="/register" className="btn btn-secondary">Create account</Link>
          </div>
        </div>

        <div className="page-grid">
          <div className="page-card">
            <div className="page-card-label">{badge}</div>
            <h3>What’s included</h3>
            <ul className="feature-list">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="page-card">
            <div className="page-card-label">At a glance</div>
            <div className="stat-list">
              {stats.map((stat, index) => (
                <div className="stat-item" key={`${stat.label}-${index}`}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
