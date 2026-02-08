import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import Classes from './pages/Classes'
import Assignments from './pages/Assignments'
import Grading from './pages/Grading'
import Rubrics from './pages/Rubrics'
import Reports from './pages/Reports'
import AITools from './pages/AITools'
import Settings from './pages/Settings'
import './styles/App.css'

function App() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [notifications, setNotifications] = useState([])
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark'
    setIsDarkMode(savedTheme === 'dark')
    document.body.classList.toggle('light', savedTheme === 'light')
  }, [])

  const toggleTheme = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    const theme = newMode ? 'dark' : 'light'
    localStorage.setItem('theme', theme)
    document.body.classList.toggle('light', theme === 'light')
  }

  const showNotification = (message, duration = 3000) => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, message }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, duration)
  }

  const renderSection = () => {
    switch(activeSection) {
      case 'dashboard':
        return <Dashboard showNotification={showNotification} />
      case 'classes':
        return <Classes showNotification={showNotification} />
      case 'assignments':
        return <Assignments showNotification={showNotification} />
      case 'grading':
        return <Grading showNotification={showNotification} />
      case 'rubrics':
        return <Rubrics showNotification={showNotification} />
      case 'reports':
        return <Reports showNotification={showNotification} />
      case 'ai-tools':
        return <AITools showNotification={showNotification} />
      case 'settings':
        return <Settings showNotification={showNotification} />
      default:
        return <Dashboard showNotification={showNotification} />
    }
  }

  return (
    <div className="app">
      <Topbar 
        isDarkMode={isDarkMode} 
        onThemeToggle={toggleTheme}
        isUserMenuOpen={isUserMenuOpen}
        setIsUserMenuOpen={setIsUserMenuOpen}
      />
      
      <div className="dashboard-container">
        <Sidebar 
          activeSection={activeSection} 
          setActiveSection={setActiveSection}
          setIsUserMenuOpen={setIsUserMenuOpen}
        />
        
        <main className="main-content">
          {renderSection()}
        </main>
      </div>

      {/* Notifications */}
      <div className="notifications-container">
        {notifications.map(notif => (
          <div key={notif.id} className="notification show">
            {notif.message}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
