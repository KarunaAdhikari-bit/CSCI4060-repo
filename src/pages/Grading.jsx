import React, { useState } from 'react'

function Grading({ showNotification }) {
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Binary Search Tree', class: 'CS202' },
    { id: 2, title: 'Web API Project', class: 'CS303' },
  ])

  const [selectedAssignment, setSelectedAssignment] = useState(assignments[0])

  const [submissions, setSubmissions] = useState([
    { id: 1, student: 'John Doe', status: 'submitted', tests: '8/10', date: 'Feb 8, 10:30 AM' },
    { id: 2, student: 'Jane Smith', status: 'graded', grade: '95', date: 'Feb 7, 11:45 PM' },
    { id: 3, student: 'Bob Johnson', status: 'pending', date: 'Due: Feb 15' },
  ])

  const [selectedSubmission, setSelectedSubmission] = useState(submissions[0])
  const [score, setScore] = useState(85)
  const [feedback, setFeedback] = useState('Great implementation! Consider optimizing the space complexity.')

  const handleGradeSave = () => {
    showNotification(`✅ Grade saved! Score: ${score}/100`)
    setSelectedSubmission(null)
  }

  return (
    <section className="section active">
      <div className="section-header">
        <h2>Grading Center</h2>
        <select 
          value={selectedAssignment?.id || ''}
          onChange={(e) => {
            const assignment = assignments.find(a => a.id === parseInt(e.target.value))
            setSelectedAssignment(assignment)
          }}
        >
          <option value="">Select an assignment...</option>
          {assignments.map(a => (
            <option key={a.id} value={a.id}>{a.title} ({a.class})</option>
          ))}
        </select>
      </div>

      <div className="grading-container">
        <div className="submissions-list">
          <h3>📤 Submissions</h3>
          {submissions.map((submission) => (
            <div 
              key={submission.id}
              className="submission-item"
              onClick={() => setSelectedSubmission(submission)}
              style={{
                borderLeft: selectedSubmission?.id === submission.id ? '3px solid #6366f1' : '3px solid transparent'
              }}
            >
              <div className="submission-header">
                <span><strong>{submission.student}</strong></span>
                <span className={`status ${submission.status}`}>
                  {submission.status === 'submitted' && '⏳ Submitted'}
                  {submission.status === 'graded' && '✅ Graded'}
                  {submission.status === 'pending' && '⏳ Pending'}
                </span>
              </div>
              <div className="submission-details muted tiny">
                {submission.tests && `Test Results: ${submission.tests} | `}
                {submission.grade && `Grade: ${submission.grade}/100 | `}
                Submitted: {submission.date}
              </div>
              <div className="submission-actions">
                <button className="btn-small">Review Code</button>
                <button className="btn-small">Run Tests</button>
                <button className="btn-small">Grade</button>
              </div>
            </div>
          ))}
        </div>

        <div className="grading-panel">
          <h3>⭐ Grading Panel</h3>
          {selectedSubmission && (
            <div className="grade-form">
              <div className="form-group">
                <label>Student: <strong>{selectedSubmission.student}</strong></label>
              </div>
              <div className="form-group">
                <label htmlFor="score">Score</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input 
                    type="number" 
                    id="score" 
                    min="0" 
                    max="100" 
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    className="input"
                  />
                  <span className="help-text">/100</span>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="feedback">Feedback</label>
                <textarea 
                  id="feedback"
                  className="input-textarea"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Provide constructive feedback..."
                />
              </div>
              <div className="form-group">
                <label>
                  <input type="checkbox" defaultChecked /> Include rubric feedback
                </label>
              </div>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleGradeSave}>
                Save Grade
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Grading
