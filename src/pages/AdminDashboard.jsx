import Card from '../components/Card';

const AdminDashboard = () => {
  // Dummy data for overview cards
  const stats = {
    totalStudents: 45,
    totalProjects: 12,
    reviewsPending: 8,
    completedReviews: 34
  };

  // Recent activities (dummy data)
  const recentActivities = [
    { id: 1, student: 'John Doe', action: 'Submitted project', project: 'Web Development', time: '2 hours ago' },
    { id: 2, student: 'Jane Smith', action: 'Completed review', project: 'Mobile App', time: '4 hours ago' },
    { id: 3, student: 'Mike Johnson', action: 'Submitted review', project: 'Database Design', time: '5 hours ago' },
    { id: 4, student: 'Sarah Williams', action: 'Uploaded project', project: 'AI Project', time: '1 day ago' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header fade-in">
        <h1>Admin Dashboard</h1>
        <p>Welcome back, Professor! Here's your overview.</p>
      </div>

      <div className="dashboard-cards fade-in">
        <Card 
          title="Total Students" 
          value={stats.totalStudents} 
          icon="👨‍🎓" 
          color="blue"
        />
        <Card 
          title="Total Projects" 
          value={stats.totalProjects} 
          icon="📁" 
          color="green"
        />
        <Card 
          title="Reviews Pending" 
          value={stats.reviewsPending} 
          icon="⏳" 
          color="orange"
        />
        <Card 
          title="Completed Reviews" 
          value={stats.completedReviews} 
          icon="✅" 
          color="purple"
        />
      </div>

      <div className="dashboard-content fade-in">
        <div className="dashboard-section">
          <h2>Recent Activities</h2>
          <div className="activity-list">
            {recentActivities.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-info">
                  <h4>{activity.student}</h4>
                  <p>{activity.action} for <strong>{activity.project}</strong></p>
                </div>
                <span className="activity-time">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <a href="/admin/create-assignment" className="action-btn">
              <span className="action-icon">➕</span>
              <span>Create Assignment</span>
            </a>
            <a href="/admin/monitor" className="action-btn">
              <span className="action-icon">📊</span>
              <span>Monitor Progress</span>
            </a>
            <a href="/admin/feedback" className="action-btn">
              <span className="action-icon">💬</span>
              <span>View Feedback</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
