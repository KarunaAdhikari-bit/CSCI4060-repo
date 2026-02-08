import React, { useState } from 'react'

function Settings({ showNotification }) {
  const [formData, setFormData] = useState({
    fullName: 'Dr. John Smith',
    email: 'j.smith@university.edu',
    department: 'Computer Science',
    timezone: 'Eastern Time (ET)',
    emailNotifications: true,
    plagiarismAlerts: true,
    weeklyReport: false,
  })

  const handleInputChange = (e) => {
    const { name, type, checked, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSaveProfile = () => {
    showNotification('✅ Profile settings updated!')
  }

  const handleChangePassword = () => {
    showNotification('✅ Password changed successfully!')
  }

  const handleSavePreferences = () => {
    showNotification('✅ Preferences saved!')
  }

  return (
    <section className="section active">
      <div className="section-header">
        <h2>Settings & Preferences</h2>
      </div>

      <div className="settings-grid">
        <div className="card">
          <h3>👤 Profile Settings</h3>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input 
              type="text" 
              id="fullName"
              name="fullName"
              className="input" 
              value={formData.fullName}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email"
              name="email"
              className="input" 
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <input 
              type="text" 
              id="department"
              name="department"
              className="input" 
              value={formData.department}
              onChange={handleInputChange}
            />
          </div>
          <button className="btn btn-primary" onClick={handleSaveProfile}>Save Changes</button>
        </div>

        <div className="card">
          <h3>🔐 Security</h3>
          <div className="form-group">
            <label htmlFor="currentPassword">Current Password</label>
            <input type="password" id="currentPassword" className="input" />
          </div>
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input type="password" id="newPassword" className="input" />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" id="confirmPassword" className="input" />
          </div>
          <button className="btn btn-primary" onClick={handleChangePassword}>Update Password</button>
        </div>

        <div className="card">
          <h3>⚙️ Preferences</h3>
          <div className="form-group">
            <label>
              <input 
                type="checkbox" 
                name="emailNotifications"
                checked={formData.emailNotifications}
                onChange={handleInputChange}
              /> Email notifications for submissions
            </label>
          </div>
          <div className="form-group">
            <label>
              <input 
                type="checkbox" 
                name="plagiarismAlerts"
                checked={formData.plagiarismAlerts}
                onChange={handleInputChange}
              /> Email notifications for plagiarism alerts
            </label>
          </div>
          <div className="form-group">
            <label>
              <input 
                type="checkbox" 
                name="weeklyReport"
                checked={formData.weeklyReport}
                onChange={handleInputChange}
              /> Weekly performance summary
            </label>
          </div>
          <div className="form-group">
            <label htmlFor="timezone">Timezone</label>
            <select 
              id="timezone"
              name="timezone"
              className="input" 
              value={formData.timezone}
              onChange={handleInputChange}
            >
              <option>Eastern Time (ET)</option>
              <option>Central Time (CT)</option>
              <option>Mountain Time (MT)</option>
              <option>Pacific Time (PT)</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={handleSavePreferences}>Save Preferences</button>
        </div>

        <div className="card">
          <h3>🗑️ Danger Zone</h3>
          <p className="muted tiny">Be careful with these options</p>
          <button 
            className="btn btn-danger"
            onClick={() => showNotification('⚠️ Clear all data action')}
          >
            Clear All Data
          </button>
          <button 
            className="btn btn-danger"
            style={{ marginTop: '0.5rem' }}
            onClick={() => showNotification('⚠️ Deactivate account action')}
          >
            Deactivate Account
          </button>
        </div>
      </div>
    </section>
  )
}

export default Settings
