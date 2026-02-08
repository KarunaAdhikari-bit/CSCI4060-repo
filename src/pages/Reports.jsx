import React, { useState } from 'react'

function Reports({ showNotification }) {
  return (
    <section className="section active">
      <div className="section-header">
        <h2>Reports & Analytics</h2>
      </div>

      <div className="report-options">
        <div className="card">
          <h3>📊 Class Performance Report</h3>
          <p className="muted">View aggregate statistics for a class</p>
          <select className="input">
            <option>Select a class...</option>
            <option>CS101: Introduction to Programming</option>
            <option>CS202: Data Structures</option>
            <option>CS303: Web Development</option>
          </select>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem' }}
            onClick={() => showNotification('📊 Generating class performance report...')}
          >
            Generate Report
          </button>
        </div>

        <div className="card">
          <h3>👤 Student Performance Report</h3>
          <p className="muted">Detailed individual student progress</p>
          <select className="input">
            <option>Select a student...</option>
            <option>John Doe</option>
            <option>Jane Smith</option>
            <option>Bob Johnson</option>
          </select>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem' }}
            onClick={() => showNotification('👤 Generating student report...')}
          >
            Generate Report
          </button>
        </div>

        <div className="card">
          <h3>📈 Assignment Analytics</h3>
          <p className="muted">Compare grades across assignments</p>
          <select className="input">
            <option>Select an assignment...</option>
            <option>Binary Search Tree</option>
            <option>Web API Project</option>
            <option>Sorting Algorithms</option>
          </select>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem' }}
            onClick={() => showNotification('📈 Generating analytics report...')}
          >
            Generate Report
          </button>
        </div>

        <div className="card">
          <h3>📥 Canvas Upload</h3>
          <p className="muted">Export grades to Canvas LMS</p>
          <select className="input">
            <option>Select a class...</option>
            <option>CS101: Introduction to Programming</option>
            <option>CS202: Data Structures</option>
            <option>CS303: Web Development</option>
          </select>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem' }}
            onClick={() => showNotification('📥 Syncing to Canvas...')}
          >
            Sync to Canvas
          </button>
        </div>
      </div>
    </section>
  )
}

export default Reports
