import React, { useState } from 'react'
import Modal from '../components/Modal'

function Assignments({ showNotification }) {
  const [classFilter, setClassFilter] = useState('')
  const [languageFilter, setLanguageFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Binary Search Tree', class: 'CS202', language: '🐍 Python', deadline: 'Feb 15, 2026', status: 'Active' },
    { id: 2, title: 'Web API Project', class: 'CS303', language: '☕ Java', deadline: 'Feb 20, 2026', status: 'Active' },
    { id: 3, title: 'Sorting Algorithms', class: 'CS101', language: '🐍 Python', deadline: 'Feb 10, 2026', status: 'Closed' },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    class: 'CS101',
    language: 'python',
    deadline: '',
    status: 'Active'
  })

  const languageMap = {
    python: '🐍 Python',
    java: '☕ Java',
    cpp: '⚙️ C++',
    javascript: '📜 JavaScript'
  }

  const handleAddAssignment = () => {
    if (!newAssignment.title.trim() || !newAssignment.deadline.trim()) {
      showNotification('⚠️ Please fill in all fields')
      return
    }

    const assignmentToAdd = {
      id: Math.max(...assignments.map(a => a.id), 0) + 1,
      title: newAssignment.title,
      class: newAssignment.class,
      language: languageMap[newAssignment.language],
      deadline: newAssignment.deadline,
      status: newAssignment.status
    }

    setAssignments([...assignments, assignmentToAdd])
    setNewAssignment({
      title: '',
      class: 'CS101',
      language: 'python',
      deadline: '',
      status: 'Active'
    })
    setIsModalOpen(false)
    showNotification(`✅ Assignment "${assignmentToAdd.title}" created successfully!`)
  }

  const handleRemoveAssignment = (assignmentId, title) => {
    setAssignments(assignments.filter(a => a.id !== assignmentId))
    showNotification(`🗑️ Assignment "${title}" removed successfully!`)
  }

  const filteredAssignments = assignments.filter(assignment => {
    return (
      (!classFilter || assignment.class === classFilter) &&
      (!languageFilter || assignment.language.includes(languageFilter)) &&
      (!statusFilter || assignment.status.toLowerCase() === statusFilter)
    )
  })

  return (
    <section className="section active">
      <div className="section-header">
        <h2>Assignment Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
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
          <option value="Python">Python</option>
          <option value="Java">Java</option>
          <option value="C++">C++</option>
          <option value="JavaScript">JavaScript</option>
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

        {filteredAssignments.map((assignment) => (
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
              <button 
                className="btn-action"
                style={{ color: 'rgba(239,68,68,.8)' }}
                onClick={() => handleRemoveAssignment(assignment.id, assignment.title)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        title="Create New Assignment"
        onClose={() => setIsModalOpen(false)}
        footerButtons={
          <>
            <button 
              className="btn btn-secondary" 
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
            <button 
              className="btn btn-primary"
              onClick={handleAddAssignment}
            >
              Create Assignment
            </button>
          </>
        }
      >
        <div className="form-group">
          <label htmlFor="assignmentTitle">Assignment Title</label>
          <input 
            type="text" 
            id="assignmentTitle"
            className="input" 
            placeholder="e.g., Binary Search Tree"
            value={newAssignment.title}
            onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label htmlFor="assignmentClass">Class</label>
          <select 
            id="assignmentClass"
            className="input"
            value={newAssignment.class}
            onChange={(e) => setNewAssignment({...newAssignment, class: e.target.value})}
          >
            <option value="CS101">CS101: Introduction to Programming</option>
            <option value="CS202">CS202: Data Structures</option>
            <option value="CS303">CS303: Web Development</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="assignmentLanguage">Programming Language</label>
          <select 
            id="assignmentLanguage"
            className="input"
            value={newAssignment.language}
            onChange={(e) => setNewAssignment({...newAssignment, language: e.target.value})}
          >
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
            <option value="javascript">JavaScript</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="assignmentDeadline">Deadline</label>
          <input 
            type="date" 
            id="assignmentDeadline"
            className="input"
            value={newAssignment.deadline}
            onChange={(e) => setNewAssignment({...newAssignment, deadline: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label htmlFor="assignmentStatus">Status</label>
          <select 
            id="assignmentStatus"
            className="input"
            value={newAssignment.status}
            onChange={(e) => setNewAssignment({...newAssignment, status: e.target.value})}
          >
            <option value="Active">Active</option>
            <option value="Drafts">Drafts</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </Modal>
    </section>
  )
}

export default Assignments
