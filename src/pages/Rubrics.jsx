import React, { useState } from 'react'

function Rubrics({ showNotification }) {
  const [rubrics, setRubrics] = useState([
    {
      id: 1,
      name: 'Algorithm Efficiency Rubric',
      description: 'For data structures assignments',
      criteria: [
        { name: 'Correctness', weight: 40 },
        { name: 'Code Quality', weight: 30 },
        { name: 'Documentation', weight: 20 },
        { name: 'Efficiency', weight: 10 },
      ]
    },
    {
      id: 2,
      name: 'Web Development Rubric',
      description: 'For web development projects',
      criteria: [
        { name: 'Functionality', weight: 35 },
        { name: 'UI/UX Design', weight: 25 },
        { name: 'Code Standards', weight: 25 },
        { name: 'Testing', weight: 15 },
      ]
    }
  ])

  return (
    <section className="section active">
      <div className="section-header">
        <h2>Rubric Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => showNotification('✏️ Rubric creation form')}
        >
          + Create Rubric
        </button>
      </div>

      <div className="rubrics-list">
        {rubrics.map((rubric) => (
          <div key={rubric.id} className="rubric-card">
            <h3>{rubric.name}</h3>
            <p className="muted tiny">{rubric.description}</p>
            <div className="rubric-criteria">
              {rubric.criteria.map((criterion, idx) => (
                <div key={idx} className="criteria-item">
                  <span><strong>{criterion.name}</strong></span>
                  <span className="weight">{criterion.weight}%</span>
                </div>
              ))}
            </div>
            <div className="rubric-actions">
              <button 
                className="btn-small"
                onClick={() => showNotification('✏️ Edit ' + rubric.name)}
              >
                Edit
              </button>
              <button 
                className="btn-small"
                onClick={() => showNotification('📋 Duplicate ' + rubric.name)}
              >
                Duplicate
              </button>
              <button 
                className="btn-small"
                onClick={() => showNotification('🗑️ Delete ' + rubric.name)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Rubrics
