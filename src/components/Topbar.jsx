import React from 'react'

function Topbar({ isDarkMode, onThemeToggle, isUserMenuOpen, setIsUserMenuOpen }) {
  return (
    <div className="topbar">
      <div className="container topbar-content">
        <div className="topbar-left">
          <h1 className="logo">📊 EasyGrade Instructor</h1>
        </div>
        <div className="topbar-right">
          <button 
            className="theme-btn" 
            onClick={onThemeToggle}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <div className="user-menu">
            <button 
              className="user-btn"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            >
              👤 Dr. Smith
            </button>
            {isUserMenuOpen && (
              <div className="dropdown show">
                <a href="#profile">Profile Settings</a>
                <a href="#password">Change Password</a>
                <a href="#logout">Logout</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Topbar
