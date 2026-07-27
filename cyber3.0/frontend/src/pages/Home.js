import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../utils/api';
import './Home.css';

const STATS = [
  { value: '50,000+', label: 'Learners Supported' },
  { value: '3', label: 'Expert Modules' },
  { value: 'Free', label: 'Course Access' },
  { value: 'DPA 2019', label: 'Compliance Aligned' },
];

const FEATURES = [
  { title: 'Landing page', desc: 'A polished hero experience and clear journey for new learners, partners and organizations.', path: '/' },
  { title: 'Authentication', desc: 'Secure login and role-based access for students, instructors, organizations and admins.', path: '/auth' },
  { title: 'Student Dashboard', desc: 'A dedicated workspace for progress tracking, XP, badges, lessons and learning momentum.', path: '/student-dashboard' },
  { title: 'Instructor Dashboard', desc: 'Course and cohort management tools for teaching teams and facilitators.', path: '/instructor-dashboard' },
  { title: 'Organization Dashboard', desc: 'Enterprise view for program adoption, compliance visibility and team readiness.', path: '/organization-dashboard' },
  { title: 'Admin Dashboard', desc: 'Operational oversight for users, content, analytics and platform governance.', path: '/admin-dashboard' },
  { title: 'Course Catalog', desc: 'Browse available learning paths and jump into individual course pages with ease.', path: '/catalog' },
  { title: 'Interactive Lessons', desc: 'Structured learning content built to keep learners engaged and moving forward.', path: '/lessons/1' },
  { title: 'Virtual Cyber Labs', desc: 'Practice in safe, realistic environments that turn theory into practical confidence.', path: '/labs' },
  { title: 'AI Tutor', desc: 'Adaptive guidance and recommendations to help learners stay on track.', path: '/ai-tutor' },
  { title: 'Quiz System', desc: 'Assess understanding with quizzes that support milestone progress and confidence.', path: '/quiz/1' },
  { title: 'Exams', desc: 'Measure readiness with structured assessments aligned to learning milestones.', path: '/exams' },
  { title: 'Certificates', desc: 'Recognize success with verifiable achievements that can be shared and trusted.', path: '/certificates' },
  { title: 'Community Forum', desc: 'Create collaborative spaces for discussion, peer support and shared growth.', path: '/community' },
  { title: 'Career Portal', desc: 'Support professional pathways with recognition, guidance and confidence-building tools.', path: '/career' },
  { title: 'Pricing', desc: 'Flexible plans for individuals, nonprofits and institutions with transparent access.', path: '/pricing' },
  { title: 'Blog', desc: 'Share insights and practical commentary on safety, resilience and cyber learning.', path: '/blog' },
  { title: 'Documentation', desc: 'Helpful guides and platform resources for onboarding and daily use.', path: '/documentation' },
  { title: 'Contact', desc: 'Simple access points for support, partnerships and implementation conversations.', path: '/contact' },
  { title: 'Support', desc: 'A dependable help experience for learners, teams and decision-makers.', path: '/support' },
];

export default function Home() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get('/courses').then(d => setCourses(d.courses || [])).catch(() => {});
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg-grid"></div>
        <div className="container">
          <div className="hero-content">
            <div className="badge badge-red hero-badge">Cybersecurity Training for Africa</div>
            <h1 className="hero-title">
              Protect Your Mission.<br/>
              <span className="text-red">Secure Your Data.</span>
            </h1>
            <p className="hero-desc">
              CyberEveryware delivers professional cybersecurity education built specifically for NGOs and civil society organizations across Africa — one organization, one community, and one individual at a time.
            </p>
            <div className="hero-actions">
              <Link to="/courses" className="btn btn-primary">Start Learning</Link>
              <Link to="/catalog" className="btn btn-secondary">Explore Platform</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map(s => (
              <div className="stat-card" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      {courses.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Curriculum</span>
              <h2 className="section-title">Available Courses</h2>
            </div>
            <div className="courses-grid">
              {courses.map(course => (
                <div className="course-card" key={course.id}>
                  <div className="course-card-header">
                    <span className="badge badge-green">{course.is_free ? 'Free' : `KES ${course.price}`}</span>
                    <span className="badge badge-gray">{course.level}</span>
                  </div>
                  <h3 className="course-card-title">{course.title}</h3>
                  <p className="course-card-desc">{course.description}</p>
                  <div className="course-card-footer">
                    {course.duration_hours && <span className="course-meta">{course.duration_hours} hours</span>}
                    <Link to={`/courses/${course.slug}`} className="btn btn-primary">View Course</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="section features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Why CyberEveryware</span>
            <h2 className="section-title">Built for Organizations That Do Good</h2>
          </div>
          <div className="features-grid">
            {FEATURES.map(f => (
              <Link to={f.path} className="feature-card" key={f.title}>
                <div className="feature-dot"></div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section section-sm">
        <div className="container">
          <div className="cta-box">
            <div className="cta-accent"></div>
            <h2 className="cta-title">Ready to Secure Your Organization?</h2>
            <p className="cta-desc">Join thousands of NGO professionals learning to protect their data, their donors, and their beneficiaries.</p>
            <Link to="/register" className="btn btn-primary">Create Free Account</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
