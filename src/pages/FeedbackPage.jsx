const FeedbackPage = () => {
  // Dummy feedback data
  const feedbacks = [
    {
      id: 1,
      reviewer: 'John Doe',
      reviewee: 'Jane Smith',
      project: 'Web Development Project',
      rating: 5,
      comment: 'Excellent work! The code is clean and well-documented. Great use of modern JavaScript features.',
      date: '2026-02-20'
    },
    {
      id: 2,
      reviewer: 'Jane Smith',
      reviewee: 'John Doe',
      project: 'Web Development Project',
      rating: 4,
      comment: 'Very good project. The UI is responsive and looks great. Could improve error handling.',
      date: '2026-02-20'
    },
    {
      id: 3,
      reviewer: 'Mike Johnson',
      reviewee: 'Sarah Williams',
      project: 'Mobile App Development',
      rating: 4,
      comment: 'Good implementation of the app features. Nice UI design. Navigation could be smoother.',
      date: '2026-02-19'
    },
    {
      id: 4,
      reviewer: 'Sarah Williams',
      reviewee: 'Mike Johnson',
      project: 'Mobile App Development',
      rating: 5,
      comment: 'Outstanding work! App performance is excellent and the code structure is very clean.',
      date: '2026-02-19'
    },
    {
      id: 5,
      reviewer: 'David Brown',
      reviewee: 'Emily Davis',
      project: 'Database Design Project',
      rating: 3,
      comment: 'Good effort. Database schema is well designed but could use better normalization in some areas.',
      date: '2026-02-18'
    },
  ];

  const renderStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h1>Student Feedback</h1>
        <p>View all peer reviews and feedback given by students.</p>
      </div>

      <div className="feedback-list">
        {feedbacks.map(feedback => (
          <div key={feedback.id} className="feedback-card">
            <div className="feedback-header">
              <div className="feedback-info">
                <h3>{feedback.reviewer} → {feedback.reviewee}</h3>
                <p className="feedback-project">Project: {feedback.project}</p>
              </div>
              <div className="feedback-meta">
                <div className="feedback-rating">{renderStars(feedback.rating)}</div>
                <span className="feedback-date">{feedback.date}</span>
              </div>
            </div>
            <div className="feedback-body">
              <p>{feedback.comment}</p>
            </div>
          </div>
        ))}
      </div>

      {feedbacks.length === 0 && (
        <div className="empty-state">
          <p>No feedback available yet.</p>
        </div>
      )}
    </div>
  );
};

export default FeedbackPage;
