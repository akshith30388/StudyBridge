import { useState } from 'react';

const ReviewPage = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [hoveredStar, setHoveredStar] = useState(0);

  // Dummy data for projects to review
  const projectsToReview = [
    {
      id: 1,
      title: 'Database Design Project',
      student: 'Mike Johnson',
      description: 'Design and implement a relational database for an e-commerce system.',
      deadline: '2026-02-24',
      submittedFile: 'database-schema.sql',
      submissionDate: '2026-02-22'
    },
    {
      id: 2,
      title: 'Cloud Computing Project',
      student: 'Sarah Williams',
      description: 'Deploy a scalable web application on AWS with load balancing.',
      deadline: '2026-02-26',
      submittedFile: 'cloud-deployment.zip',
      submissionDate: '2026-02-21'
    },
  ];

  const handleProjectSelect = (project) => {
    setSelectedProject(project);
    setRating(0);
    setFeedback('');
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (rating === 0) {
      alert('Please provide a rating!');
      return;
    }
    if (feedback.trim() === '') {
      alert('Please provide feedback!');
      return;
    }
    
    alert(`Review submitted successfully!\nRating: ${rating} stars\nFeedback: ${feedback}`);
    
    // Reset form
    setRating(0);
    setFeedback('');
    setSelectedProject(null);
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => {
      const starValue = index + 1;
      return (
        <span
          key={starValue}
          className={`star ${starValue <= (hoveredStar || rating) ? 'star-filled' : 'star-empty'}`}
          onClick={() => setRating(starValue)}
          onMouseEnter={() => setHoveredStar(starValue)}
          onMouseLeave={() => setHoveredStar(0)}
        >
          ★
        </span>
      );
    });
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h1>Peer Review</h1>
        <p>Review projects submitted by your peers and provide constructive feedback.</p>
      </div>

      <div className="review-layout">
        <div className="review-sidebar">
          <h3>Projects to Review</h3>
          <div className="review-list-sidebar">
            {projectsToReview.map(project => (
              <div 
                key={project.id} 
                className={`review-card-sidebar ${selectedProject?.id === project.id ? 'active' : ''}`}
                onClick={() => handleProjectSelect(project)}
              >
                <h4>{project.title}</h4>
                <p className="student-name">By: {project.student}</p>
                <p className="deadline-text">Deadline: {project.deadline}</p>
              </div>
            ))}
          </div>
          {projectsToReview.length === 0 && (
            <p className="empty-message">No projects to review.</p>
          )}
        </div>

        <div className="review-main">
          {selectedProject ? (
            <>
              <div className="project-review-details">
                <h2>{selectedProject.title}</h2>
                <p className="student-info">Submitted by: <strong>{selectedProject.student}</strong></p>
                <p className="project-description">{selectedProject.description}</p>
                <div className="project-meta">
                  <p><strong>Submission Date:</strong> {selectedProject.submissionDate}</p>
                  <p><strong>Deadline:</strong> {selectedProject.deadline}</p>
                  <p><strong>Submitted File:</strong> {selectedProject.submittedFile}</p>
                </div>
                <button className="btn btn-secondary">
                  📥 Download Project Files
                </button>
              </div>

              <div className="review-form-container">
                <h3>Provide Your Review</h3>
                <form onSubmit={handleSubmitReview} className="review-form">
                  <div className="form-group">
                    <label>Rating (1-5 Stars)</label>
                    <div className="star-rating">
                      {renderStars()}
                    </div>
                    <p className="rating-text">
                      {rating > 0 ? `You rated: ${rating} star${rating > 1 ? 's' : ''}` : 'Click to rate'}
                    </p>
                  </div>

                  <div className="form-group">
                    <label htmlFor="feedback">Your Feedback</label>
                    <textarea
                      id="feedback"
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Provide constructive feedback on the project. Include what was done well and areas for improvement..."
                      rows="8"
                      required
                    />
                    <p className="form-hint">
                      Be specific and constructive. Good feedback helps your peers improve.
                    </p>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      Submit Review
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={() => {
                        setRating(0);
                        setFeedback('');
                      }}
                    >
                      Reset
                    </button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <p>Select a project from the sidebar to start reviewing.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;
