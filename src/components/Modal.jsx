import React from 'react'

function Modal({ isOpen, title, onClose, children, footerButtons }) {
  if (!isOpen) return null

  return (
    <div className="modal open" onClick={(e) => {
      if (e.target.classList.contains('modal')) onClose()
    }}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
        {footerButtons && (
          <div className="modal-footer">
            {footerButtons}
          </div>
        )}
      </div>
    </div>
  )
}

export default Modal
