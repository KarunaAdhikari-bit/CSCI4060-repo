import React, { useState } from 'react'
import StatCard from '../components/StatCard'
import Modal from '../components/Modal'

function Dashboard({ showNotification }) {
  const [isClassModalOpen, setIsClassModalOpen] = useState(false)

  const stats = [
    { icon: '🏫', number: '3', label: 'Active Classes' },
    { icon: '📝', number: '12', label: 'Total Assignments' },
    { icon: '👥', number: '87', label: 'Total Students' },
    { icon: '📊', number: '64%', label: 'Avg Submission Rate' },
  ]

  return (
    <section className="section active">
      <div className="section-header">
        <h2>Welcome Back, Dr. Smith!</h2>
        <p className="muted">Here's your teaching overview</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <StatCard 
            key={idx}
            icon={stat.icon} 
            number={stat.number} 
            label={stat.label}
          />
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h3>📋 Pending Grades</h3>
          <div className="activity-list">
            <div className="activity-item">
              <span>CS101 - Assignment 3</span>
              <span className="badge">23 Pending</span>
            </div>
            <div className="activity-item">
              <span>CS202 - Lab 5</span>
              <span className="badge">15 Pending</span>
            </div>
            <div className="activity-item">
              <span>CS303 - Midterm Project</span>
              <span className="badge">8 Pending</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>🚀 Recent Assignments</h3>
          <div className="activity-list">
            <div className="activity-item">
              <span>Binary Tree Implementation</span>
              <span className="badge time">2 hours ago</span>
            </div>
            <div className="activity-item">
              <span>Web Scraping Project</span>
              <span className="badge time">1 day ago</span>
            </div>
            <div className="activity-item">
              <span>Database Design</span>
              <span className="badge time">3 days ago</span>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isClassModalOpen}
        title="Create New Class"
        onClose={() => setIsClassModalOpen(false)}
        footerButtons={
          <>
            <button className="btn btn-secondary" onClick={() => setIsClassModalOpen(false)}>Cancel</button>
            <button className="btn btn-primary">Create Class</button>
          </>
        }
      >
        <div className="form-group">
          <label>Class Name</label>
          <input type="text" className="input" placeholder="e.g., CS101: Intro to Programming" />
        </div>
        <div className="form-group">
          <label>Semester</label>
          <select className="input">
            <option>Spring 2026</option>
            <option>Fall 2025</option>
            <option>Summer 2025</option>
          </select>
        </div>
        <div className="form-group">
          <label>Student Roster</label>
          <select className="input">
            <option>Create manually</option>
            <option>Import from Canvas</option>
            <option>Import from CSV</option>
          </select>
        </div>
      </Modal>
    </section>
  )
}

export default Dashboard
