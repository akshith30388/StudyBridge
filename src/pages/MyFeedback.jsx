const MyFeedback = () => {
  // Dummy feedback data received by the student
  const feedbackReceived = [
    {
      id: 1,
      project: 'Web Development Project',
      reviewer: 'Jane Smith',
      rating: 5,
      comment: 'Excellent work! Your code is clean, well-structured, and follows best practices. The UI is responsive and looks professional. Keep up the great work!',
      date: '2026-02-20',
      helpful: true
    },
    {
      id: 2,
      project: 'Web Development Project',
      reviewer: 'Prof. Anderson',
      rating: 4,
      comment: 'Very good implementation. The functionality is solid and the design is appealing. Consider adding more comments in your code for better maintainability.',
      date: '2026-02-21',
      helpful: true
    },
    {
      id: 3,
      project: 'AI & Machine Learning',
      reviewer: 'Sarah Williams',
      rating: 5,
      comment: 'Outstanding project! The model accuracy is impressive and the documentation is thorough. Your approach to feature engineering was particularly clever.',
      date: '2026-02-19',
      helpful: true
    },
    {
      id: 4,
      project: 'AI & Machine Learning',
      reviewer: 'David Brown',
      rating: 4,
      comment: 'Great work on the machine learning implementation. The results are good. You might want to experiment with different hyperparameters to potentially improve performance further.',
      date: '2026-02-19',
      helpful: true
    },
    {
      id: 5,
      project: 'Mobile App Development',
      reviewer: 'Mike Johnson',
      rating: 3,
      comment: 'Good start on the mobile app. The core functionality works well. However, the app could benefit from better error handling and loading states. Also, consider optimizing the performance on older devices.',
      date: '2026-02-18',
      helpful: true
    },
  ];

  const renderStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const getAverageRating = () => {
    const total = feedbackReceived.reduce((sum, fb) => sum + fb.rating, 0);
    return (total / feedbackReceived.length).toFixed(1);
  };

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    feedbackReceived.forEach(fb => {
      distribution[fb.rating]++;
    });
    return distribution;
  };

  const ratingDist = getRatingDistribution();

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h1>My Feedback</h1>
        <p>View all the feedback you've received from peers and instructors.</p>
      </div>

      <div className="feedback-stats">
        <div className="stat-card">
          <h3>Total Feedback</h3>
          <p className="stat-value">{feedbackReceived.length}</p>
        </div>
        <div className="stat-card">
          <h3>Average Rating</h3>
          <p className="stat-value">{getAverageRating()} ⭐</p>
        </div>
        <div className="stat-card">
          <h3>5-Star Reviews</h3>
          <p className="stat-value">{ratingDist[5]}</p>
        </div>
      </div>

      <div className="rating-breakdown">
        <h3>Rating Distribution</h3>
        <div className="rating-bars">
          {[5, 4, 3, 2, 1].map(star => (
            <div key={star} className="rating-bar-row">
              <span className="rating-label">{star} ⭐</span>
              <div className="rating-bar-bg">
                <div 
                  className="rating-bar-fill" 
                  style={{width: `${(ratingDist[star] / feedbackReceived.length) * 100}%`}}
                ></div>
              </div>
              <span className="rating-count">{ratingDist[star]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="feedback-list">
        <h3>All Feedback</h3>
        {feedbackReceived.map(feedback => (
          <div key={feedback.id} className="feedback-card">
            <div className="feedback-header">
              <div className="feedback-info">
                <h4>{feedback.project}</h4>
                <p className="reviewer-name">Reviewed by: {feedback.reviewer}</p>
              </div>
              <div className="feedback-meta">
                <div className="feedback-rating">{renderStars(feedback.rating)}</div>
                <span className="feedback-date">{feedback.date}</span>
              </div>
            </div>
            <div className="feedback-body">
              <p>{feedback.comment}</p>
            </div>
            <div className="feedback-actions">
              <button className="btn-link">👍 Helpful</button>
              <button className="btn-link">💬 Reply</button>
            </div>
          </div>
        ))}
      </div>

      {feedbackReceived.length === 0 && (
        <div className="empty-state">
          <p>You haven't received any feedback yet.</p>
        </div>
      )}
    </div>
  );
};

export default MyFeedback;
