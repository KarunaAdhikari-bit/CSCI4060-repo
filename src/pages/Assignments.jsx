import React, { useState } from 'react'

function Assignments({ showNotification }) {
  const [classFilter, setClassFilter] = useState('')
  const [languageFilter, setLanguageFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Binary Search Tree', class: 'CS202', language: '🐍 Python', deadline: 'Feb 15, 2026', status: 'Active' },
    { id: 2, title: 'Web API Project', class: 'CS303', language: '☕ Java', deadline: 'Feb 20, 2026', status: 'Active' },
    { id: 3, title: 'Sorting Algorithms', class: 'CS101', language: '🐍 Python', deadline: 'Feb 10, 2026', status: 'Closed' },
  ])

  return (
    <section className="section active">
      <div className="section-header">
        <h2>Assignment Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => showNotification('📝 Assignment creation form')}
        >
          + Create Assignment
        </button>
      </div>

      <div className="filters">
        <select 
          value={classFilter} 
          onChange={(e) => setClassFilter(e.target.value)}
        >
          <option value="">All Classes</option>
          <option value="cs101">CS101</option>
          <option value="cs202">CS202</option>
          <option value="cs303">CS303</option>
        </select>
        <select 
          value={languageFilter} 
          onChange={(e) => setLanguageFilter(e.target.value)}
        >
          <option value="">All Languages</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
          <option value="javascript">JavaScript</option>
        </select>
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="drafts">Drafts</option>
          <option value="active">Active</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div className="assignments-table">
        <div className="table-header">
          <div className="col col-title">Assignment</div>
          <div className="col col-class">Class</div>
          <div className="col col-language">Language</div>
          <div className="col col-deadline">Deadline</div>
          <div className="col col-status">Status</div>
          <div className="col col-actions">Actions</div>
        </div>

        {assignments.map((assignment) => (
          <div key={assignment.id} className="table-row">
            <div className="col col-title"><strong>{assignment.title}</strong></div>
            <div className="col col-class">{assignment.class}</div>
            <div className="col col-language">{assignment.language}</div>
            <div className="col col-deadline">{assignment.deadline}</div>
            <div className="col col-status">
              <span className={`status ${assignment.status.toLowerCase()}`}>
                {assignment.status}
              </span>
            </div>
            <div className="col col-actions">
              <button 
                className="btn-action"
                onClick={() => showNotification('✏️ Edit ' + assignment.title)}
              >
                Edit
              </button>
              <button 
                className="btn-action"
                onClick={() => showNotification('👁️ View ' + assignment.title)}
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Assignments
