import React, { useEffect, useState } from 'react'
import Modal from '../components/Modal'

function Classes({ showNotification }) {
  const defaultClasses = [
    { id: 1, name: 'CS101: Introduction to Programming', semester: 'Spring 2026', students: 29 },
    { id: 2, name: 'CS202: Data Structures', semester: 'Spring 2026', students: 35 },
    { id: 3, name: 'CS303: Web Development', semester: 'Spring 2026', students: 23 },
    { id: 4, name: 'CS210: Discrete Mathematics', semester: 'Spring 2026', students: 41 },
    { id: 5, name: 'CS240: Computer Organization', semester: 'Spring 2026', students: 32 },
    { id: 6, name: 'CS260: Algorithms', semester: 'Spring 2026', students: 28 },
    { id: 7, name: 'CS315: Operating Systems', semester: 'Spring 2026', students: 26 },
    { id: 8, name: 'CS330: Databases', semester: 'Spring 2026', students: 30 },
    { id: 9, name: 'CS350: Software Engineering', semester: 'Spring 2026', students: 24 },
    { id: 10, name: 'CS360: Computer Networks', semester: 'Spring 2026', students: 27 },
  ]

  const mergeClasses = (baseClasses, savedClasses) => {
    const merged = new Map()
    baseClasses.forEach(item => merged.set(item.name, item))
    savedClasses.forEach(item => merged.set(item.name, item))
    return Array.from(merged.values())
  }

  const [classes, setClasses] = useState(() => {
    const saved = localStorage.getItem('classes')
    if (!saved) return defaultClasses

    try {
      const parsed = JSON.parse(saved)
      if (!Array.isArray(parsed) || parsed.length === 0) return defaultClasses
      return mergeClasses(defaultClasses, parsed)
    } catch (error) {
      return defaultClasses
    }
  })

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newClass, setNewClass] = useState({
    name: '',
    semester: 'Spring 2026',
    students: 0
  })

  const handleAction = (action, className) => {
    showNotification(`→ ${action} - ${className}`)
  }

  const handleAddClass = () => {
    if (!newClass.name.trim()) {
      showNotification('⚠️ Please enter a class name')
      return
    }

    const classToAdd = {
      id: Math.max(...classes.map(c => c.id), 0) + 1,
      name: newClass.name,
      semester: newClass.semester,
      students: parseInt(newClass.students) || 0
    }

    setClasses([...classes, classToAdd])
    setNewClass({ name: '', semester: 'Spring 2026', students: 0 })
    setIsModalOpen(false)
    showNotification(`✅ Class "${classToAdd.name}" added successfully!`)
    window.dispatchEvent(new Event('classesUpdated'))
  }

  const handleRemoveClass = (classId, className) => {
    setClasses(classes.filter(c => c.id !== classId))
    showNotification(`🗑️ Class "${className}" removed successfully!`)
    window.dispatchEvent(new Event('classesUpdated'))
  }

  useEffect(() => {
    localStorage.setItem('classes', JSON.stringify(classes))
  }, [classes])

  return (
    <section className="section active">
      <div className="section-header">
        <h2>Classes Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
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
              <button 
                className="btn-small"
                style={{ color: 'rgba(239,68,68,.9)', borderColor: 'rgba(239,68,68,.3)' }}
                onClick={() => handleRemoveClass(classItem.id, classItem.name)}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        title="Create New Class"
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
              onClick={handleAddClass}
            >
              Create Class
            </button>
          </>
        }
      >
        <div className="form-group">
          <label htmlFor="className">Class Name</label>
          <input 
            type="text" 
            id="className"
            className="input" 
            placeholder="e.g., CS101: Intro to Programming"
            value={newClass.name}
            onChange={(e) => setNewClass({...newClass, name: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label htmlFor="semester">Semester</label>
          <select 
            id="semester"
            className="input"
            value={newClass.semester}
            onChange={(e) => setNewClass({...newClass, semester: e.target.value})}
          >
            <option>Spring 2026</option>
            <option>Fall 2025</option>
            <option>Summer 2025</option>
            <option>Winter 2025</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="studentCount">Number of Students</label>
          <input 
            type="number" 
            id="studentCount"
            className="input" 
            placeholder="Enter number of students"
            value={newClass.students}
            onChange={(e) => setNewClass({...newClass, students: e.target.value})}
            min="0"
          />
        </div>
      </Modal>
    </section>
  )
}

export default Classes
