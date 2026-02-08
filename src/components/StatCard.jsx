import React from 'react'

function StatCard({ icon, number, label }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <h3>{number}</h3>
        <p>{label}</p>
      </div>
    </div>
  )
}

export default StatCard
