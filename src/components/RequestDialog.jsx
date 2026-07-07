import { useState } from 'react'
import { Dialog } from './Dialog'
import { Button } from './Button'
import { TextareaField } from './FormField'
import { validateRequestForm } from '../utils/validators'

export function RequestDialog({ open, book, onClose, onSubmit }) {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function handleClose() {
    setMessage('')
    setError('')
    onClose()
  }

  function handleSubmit(event) {
    event.preventDefault()
    const errors = validateRequestForm({ message })
    if (errors.message) {
      setError(errors.message)
      return
    }
    onSubmit(message)
    setMessage('')
    setError('')
  }

  if (!book) return null

  return (
    <Dialog open={open} onClose={handleClose} titleId="request-dialog-title">
      <h2 id="request-dialog-title">Request &ldquo;{book.title}&rdquo;</h2>
      <p>Send an exchange request to the owner of this book.</p>
      <div className="dialog__location">
        <strong>Exchange location:</strong> {book.location}
      </div>
      <form onSubmit={handleSubmit}>
        <TextareaField
          label="Message (optional)"
          hint="Up to 240 characters."
          value={message}
          maxLength={240}
          onChange={(event) => setMessage(event.target.value)}
          error={error}
        />
        <div className="dialog__actions">
          <Button variant="secondary" type="button" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit">
            Send request
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
