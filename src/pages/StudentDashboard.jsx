import Card from '../components/Card';

const StudentDashboard = () => {
  // Dummy data for student dashboard
  const stats = {
    myProjects: 3,
    pendingReviews: 2,
    feedbackReceived: 5,
    completedReviews: 4
  };

  // My projects (dummy data)
  const myProjects = [
    { 
      id: 1, 
      title: 'Web Development Project', 
      status: 'Submitted', 
      dueDate: '2026-02-25',
      progress: 100
    },
    { 
      id: 2, 
      title: 'Mobile App Development', 
      status: 'In Progress', 
      dueDate: '2026-03-01',
      progress: 60
    },
    { 
      id: 3, 
      title: 'AI & Machine Learning', 
      status: 'Submitted', 
      dueDate: '2026-02-28',
      progress: 100
    },
  ];

  // Pending reviews (dummy data)
  const pendingReviews = [
    { 
      id: 1, 
      project: 'Database Design Project', 
      student: 'Mike Johnson', 
      deadline: '2026-02-24'
    },
    { 
      id: 2, 
      project: 'Cloud Computing Project', 
      student: 'Sarah Williams', 
      deadline: '2026-02-26'
    },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header fade-in">
        <h1>Student Dashboard</h1>
        <p>Welcome back! Here's your current progress.</p>
      </div>

      <div className="dashboard-cards fade-in">
        <Card 
          title="My Projects" 
          value={stats.myProjects} 
          icon="📁" 
          color="blue"
        />
        <Card 
          title="Pending Reviews" 
          value={stats.pendingReviews} 
          icon="⏳" 
          color="orange"
        />
        <Card 
          title="Feedback Received" 
          value={stats.feedbackReceived} 
          icon="💬" 
          color="purple"
        />
        <Card 
          title="Completed Reviews" 
          value={stats.completedReviews} 
          icon="✅" 
          color="green"
        />
      </div>

      <div className="dashboard-content fade-in">
        <div className="dashboard-section">
          <h2>My Projects</h2>
          <div className="project-list">
            {myProjects.map(project => (
              <div key={project.id} className="project-item">
                <div className="project-info">
                  <h4>{project.title}</h4>
                  <p>Due: {project.dueDate}</p>
                  <span className={`status-badge ${project.status === 'Submitted' ? 'status-submitted' : 'status-progress'}`}>
                    {project.status}
                  </span>
                </div>
                <div className="project-progress">
                  <div className="progress-bar-container">
                    <div className="progress-bar" style={{width: `${project.progress}%`}}></div>
                  </div>
                  <span className="progress-text">{project.progress}%</span>
                </div>
              </div>
            ))}
          </div>
          <a href="/student/collaboration" className="btn btn-secondary">View All Projects</a>
        </div>

        <div className="dashboard-section">
          <h2>Pending Reviews</h2>
          <div className="review-list">
            {pendingReviews.map(review => (
              <div key={review.id} className="review-item">
                <div className="review-info">
                  <h4>{review.project}</h4>
                  <p>By: {review.student}</p>
                  <p className="review-deadline">Deadline: {review.deadline}</p>
                </div>
                <a href="/student/review" className="btn btn-primary btn-sm">Review Now</a>
              </div>
            ))}
          </div>
          {pendingReviews.length === 0 && (
            <p className="empty-message">No pending reviews at the moment.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
