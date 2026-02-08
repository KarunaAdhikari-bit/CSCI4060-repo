import React from 'react'

function Sidebar({ activeSection, setActiveSection, setIsUserMenuOpen }) {
  const navItems = [
    { id: 'dashboard', label: '📈 Dashboard' },
    { id: 'classes', label: '🏫 Classes' },
    { id: 'assignments', label: '📝 Assignments' },
    { id: 'grading', label: '✅ Grading' },
    { id: 'rubrics', label: '📋 Rubrics' },
    { id: 'reports', label: '📊 Reports' },
    { id: 'ai-tools', label: '🤖 AI Tools' },
    { id: 'settings', label: '⚙️ Settings' },
  ]

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId)
    setIsUserMenuOpen(false)
  }

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => handleNavClick(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
