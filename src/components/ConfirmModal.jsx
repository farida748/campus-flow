import { useEffect } from 'react'
import { createPortal } from 'react-dom'

// createPortal renders the modal directly inside <body>, outside the page
// layout, so it always sits on top of everything (no z-index / overflow issues).
function ConfirmModal({ open, title, message, confirmLabel = 'Confirm', busy, onConfirm, onCancel }) {
  useEffect(() => {
    if (!open) return
    // Close the modal with the Escape key
    function handleKey(event) {
      if (event.key === 'Escape' && !busy) onCancel()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, busy, onCancel])

  if (!open) return null

  return createPortal(
    <div className="modal-backdrop" onClick={busy ? undefined : onCancel}>
      <div
        aria-labelledby="confirm-modal-title"
        aria-modal="true"
        className="modal-card"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <h2 id="confirm-modal-title">{title}</h2>
        <p>{message}</p>
        <div className="modal-actions">
          <button className="secondary-button" disabled={busy} onClick={onCancel} type="button">
            Cancel
          </button>
          <button className="danger-button" disabled={busy} onClick={onConfirm} type="button">
            {busy ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ConfirmModal
