import { useState } from 'react';

const CollaborationPage = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [uploadFile, setUploadFile] = useState(null);
  const [comment, setComment] = useState('');

  // Dummy project data
  const projects = [
    {
      id: 1,
      title: 'Web Development Project',
      description: 'Build a responsive web application using React and modern CSS.',
      deadline: '2026-02-25',
      status: 'Submitted',
      groupMembers: ['You', 'Jane Smith'],
      submission: 'project-files.zip'
    },
    {
      id: 2,
      title: 'Mobile App Development',
      description: 'Create a mobile app prototype with React Native.',
      deadline: '2026-03-01',
      status: 'In Progress',
      groupMembers: ['You', 'Mike Johnson'],
      submission: null
    },
    {
      id: 3,
      title: 'AI & Machine Learning',
      description: 'Implement a machine learning model for image classification.',
      deadline: '2026-02-28',
      status: 'Submitted',
      groupMembers: ['You', 'Sarah Williams', 'David Brown'],
      submission: 'ml-model.zip'
    },
  ];

  // Dummy discussion data
  const discussions = {
    1: [
      { id: 1, user: 'Jane Smith', message: 'I have completed the frontend part. Can you review?', time: '2 hours ago' },
      { id: 2, user: 'You', message: 'Looks great! I will work on the API integration.', time: '1 hour ago' },
    ],
    2: [
      { id: 1, user: 'Mike Johnson', message: 'Let\'s meet tomorrow to discuss the UI design.', time: '1 day ago' },
      { id: 2, user: 'You', message: 'Sure! I\'ll prepare some mockups.', time: '20 hours ago' },
    ],
    3: [
      { id: 1, user: 'Sarah Williams', message: 'The model is training. Should be done by tonight.', time: '5 hours ago' },
      { id: 2, user: 'David Brown', message: 'I\'ll prepare the documentation.', time: '4 hours ago' },
    ],
  };

  const handleFileChange = (e) => {
    setUploadFile(e.target.files[0]);
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (uploadFile) {
      alert(`File "${uploadFile.name}" uploaded successfully!`);
      setUploadFile(null);
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      alert('Comment posted!');
      setComment('');
    }
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h1>Project Collaboration</h1>
        <p>Collaborate with your peers and manage your projects.</p>
      </div>

      <div className="collaboration-layout">
        <div className="project-sidebar">
          <h3>My Projects</h3>
          <div className="project-list-sidebar">
            {projects.map(project => (
              <div 
                key={project.id} 
                className={`project-card-sidebar ${selectedProject?.id === project.id ? 'active' : ''}`}
                onClick={() => setSelectedProject(project)}
              >
                <h4>{project.title}</h4>
                <span className={`status-badge ${project.status === 'Submitted' ? 'status-submitted' : 'status-progress'}`}>
                  {project.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="project-main">
          {selectedProject ? (
            <>
              <div className="project-details">
                <h2>{selectedProject.title}</h2>
                <p className="project-description">{selectedProject.description}</p>
                <div className="project-meta">
                  <p><strong>Deadline:</strong> {selectedProject.deadline}</p>
                  <p><strong>Status:</strong> {selectedProject.status}</p>
                  <p><strong>Group Members:</strong> {selectedProject.groupMembers.join(', ')}</p>
                </div>
              </div>

              <div className="project-upload">
                <h3>Upload Project Files</h3>
                <form onSubmit={handleUpload}>
                  <div className="file-upload-area">
                    <input 
                      type="file" 
                      id="file-upload" 
                      onChange={handleFileChange}
                      className="file-input"
                    />
                    <label htmlFor="file-upload" className="file-label">
                      {uploadFile ? uploadFile.name : 'Choose a file or drag here'}
                    </label>
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={!uploadFile}>
                    Upload
                  </button>
                </form>
                {selectedProject.submission && (
                  <p className="submission-status">
                    ✅ Current submission: <strong>{selectedProject.submission}</strong>
                  </p>
                )}
              </div>

              <div className="project-discussion">
                <h3>Discussion</h3>
                <div className="discussion-thread">
                  {discussions[selectedProject.id]?.map(msg => (
                    <div key={msg.id} className="discussion-message">
                      <div className="message-header">
                        <strong>{msg.user}</strong>
                        <span className="message-time">{msg.time}</span>
                      </div>
                      <p>{msg.message}</p>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleCommentSubmit} className="comment-form">
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Add a comment..."
                    rows="3"
                  />
                  <button type="submit" className="btn btn-primary">Post Comment</button>
                </form>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <p>Select a project from the sidebar to view details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CollaborationPage;
