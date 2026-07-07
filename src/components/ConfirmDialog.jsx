import { Dialog } from './Dialog'
import { Button } from './Button'

export function ConfirmDialog({ open, title, description, confirmLabel = 'Confirm', onConfirm, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} titleId="confirm-dialog-title">
      <h2 id="confirm-dialog-title">{title}</h2>
      <p>{description}</p>
      <div className="dialog__actions">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="destructive" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Dialog>
  )
}
