import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title fade-in">Welcome to StudyBridge</h1>
          <p className="hero-subtitle fade-in">
            A Modern Peer Review and Collaboration Platform for Students
          </p>
          <p className="hero-description fade-in">
            Collaborate with peers, review projects, and get valuable feedback to improve your skills.
          </p>
          <div className="hero-buttons fade-in">
            <Link to="/login" className="btn btn-primary">Get Started</Link>
            <Link to="/register" className="btn btn-secondary">Sign Up</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">Why Choose StudyBridge?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Collaborative Learning</h3>
            <p>Work together with your peers on projects and learn from each other.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Peer Reviews</h3>
            <p>Give and receive constructive feedback to improve your work quality.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Track Progress</h3>
            <p>Monitor your submissions, reviews, and feedback in one place.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👨‍🏫</div>
            <h3>Teacher Dashboard</h3>
            <p>Instructors can create assignments and monitor student progress easily.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
