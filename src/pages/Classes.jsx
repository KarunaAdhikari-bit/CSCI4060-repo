import React, { useState } from 'react'

function Classes({ showNotification }) {
  const [classes, setClasses] = useState([
    { id: 1, name: 'CS101: Introduction to Programming', semester: 'Spring 2026', students: 29 },
    { id: 2, name: 'CS202: Data Structures', semester: 'Spring 2026', students: 35 },
    { id: 3, name: 'CS303: Web Development', semester: 'Spring 2026', students: 23 },
  ])

  const handleAction = (action, className) => {
    showNotification(`→ ${action} - ${className}`)
  }

  return (
    <section className="section active">
      <div className="section-header">
        <h2>Classes Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => showNotification('📝 Class creation form')}
        >
          + New Class
        </button>
      </div>

      <div className="classes-grid">
        {classes.map((classItem) => (
          <div key={classItem.id} className="class-card">
            <h3>{classItem.name}</h3>
            <div className="class-meta">
              <span>📚 Semester: {classItem.semester}</span>
              <span>👥 {classItem.students} Students</span>
            </div>
            <div className="class-actions">
              <button 
                className="btn-small"
                onClick={() => handleAction('View Students', classItem.name)}
              >
                View Students
              </button>
              <button 
                className="btn-small"
                onClick={() => handleAction('View Assignments', classItem.name)}
              >
                View Assignments
              </button>
              <button 
                className="btn-small"
                onClick={() => handleAction('Edit', classItem.name)}
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Classes
