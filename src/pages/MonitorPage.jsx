const MonitorPage = () => {
  // Dummy data for monitoring
  const projects = [
    {
      id: 1,
      title: 'Web Development Project',
      students: ['John Doe', 'Jane Smith'],
      submissionStatus: 'Submitted',
      reviewsCompleted: '2/2',
      progress: 100
    },
    {
      id: 2,
      title: 'Mobile App Development',
      students: ['Mike Johnson', 'Sarah Williams'],
      submissionStatus: 'Submitted',
      reviewsCompleted: '1/2',
      progress: 50
    },
    {
      id: 3,
      title: 'Database Design Project',
      students: ['David Brown', 'Emily Davis'],
      submissionStatus: 'Pending',
      reviewsCompleted: '0/2',
      progress: 0
    },
    {
      id: 4,
      title: 'AI & Machine Learning',
      students: ['John Doe', 'Mike Johnson'],
      submissionStatus: 'Submitted',
      reviewsCompleted: '2/2',
      progress: 100
    },
    {
      id: 5,
      title: 'Cloud Computing Project',
      students: ['Jane Smith', 'Sarah Williams'],
      submissionStatus: 'In Progress',
      reviewsCompleted: '0/2',
      progress: 25
    },
  ];

  const getStatusClass = (status) => {
    switch(status) {
      case 'Submitted': return 'status-submitted';
      case 'Pending': return 'status-pending';
      case 'In Progress': return 'status-progress';
      default: return '';
    }
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h1>Monitor Collaboration</h1>
        <p>Track student submissions and peer review progress.</p>
      </div>

      <div className="monitor-stats">
        <div className="stat-card">
          <h3>Total Projects</h3>
          <p className="stat-value">{projects.length}</p>
        </div>
        <div className="stat-card">
          <h3>Completed Reviews</h3>
          <p className="stat-value">5</p>
        </div>
        <div className="stat-card">
          <h3>Pending Reviews</h3>
          <p className="stat-value">5</p>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Project Title</th>
              <th>Students Involved</th>
              <th>Submission Status</th>
              <th>Reviews Completed</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(project => (
              <tr key={project.id}>
                <td>
                  <strong>{project.title}</strong>
                </td>
                <td>
                  {project.students.join(', ')}
                </td>
                <td>
                  <span className={`status-badge ${getStatusClass(project.submissionStatus)}`}>
                    {project.submissionStatus}
                  </span>
                </td>
                <td>
                  <span className="reviews-count">{project.reviewsCompleted}</span>
                </td>
                <td>
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar" 
                      style={{width: `${project.progress}%`}}
                    ></div>
                  </div>
                  <span className="progress-text">{project.progress}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MonitorPage;
