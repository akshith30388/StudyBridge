import { useState } from 'react';

const CreateAssignment = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
    selectedStudents: []
  });

  // Dummy student list
  const students = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com' },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com' },
    { id: 5, name: 'David Brown', email: 'david@example.com' },
    { id: 6, name: 'Emily Davis', email: 'emily@example.com' },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleStudentSelect = (studentId) => {
    const isSelected = formData.selectedStudents.includes(studentId);
    if (isSelected) {
      setFormData({
        ...formData,
        selectedStudents: formData.selectedStudents.filter(id => id !== studentId)
      });
    } else {
      setFormData({
        ...formData,
        selectedStudents: [...formData.selectedStudents, studentId]
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Assignment Created:', formData);
    alert('Assignment created successfully!');
    // Reset form
    setFormData({
      title: '',
      description: '',
      deadline: '',
      selectedStudents: []
    });
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h1>Create Peer Review Assignment</h1>
        <p>Set up a new assignment for students to collaborate and review.</p>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="assignment-form">
          <div className="form-group">
            <label htmlFor="title">Assignment Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Web Development Project Review"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide detailed instructions for the assignment..."
              rows="6"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="deadline">Deadline</label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Select Students</label>
            <p className="form-hint">Choose students who will participate in this assignment.</p>
            <div className="student-select-list">
              {students.map(student => (
                <div key={student.id} className="student-select-item">
                  <input
                    type="checkbox"
                    id={`student-${student.id}`}
                    checked={formData.selectedStudents.includes(student.id)}
                    onChange={() => handleStudentSelect(student.id)}
                  />
                  <label htmlFor={`student-${student.id}`}>
                    <span className="student-name">{student.name}</span>
                    <span className="student-email">{student.email}</span>
                  </label>
                </div>
              ))}
            </div>
            <p className="selected-count">
              {formData.selectedStudents.length} student(s) selected
            </p>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Create Assignment
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => window.history.back()}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAssignment;
