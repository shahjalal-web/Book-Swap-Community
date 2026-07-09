import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { TextField } from '../components/FormField'
import { Button } from '../components/Button'
import './AuthPages.css'

const INITIAL_FIELDS = { name: '', email: '', password: '', confirmPassword: '', neighborhood: '' }

export function RegisterPage() {
  const { register, currentUser } = useApp()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const [fields, setFields] = useState(INITIAL_FIELDS)
  const [errors, setErrors] = useState({})

  if (currentUser) return <Navigate to="/dashboard" replace />

  function updateField(name, value) {
    setFields((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const result = register(fields)
    if (!result.ok) {
      setErrors(result.errors)
      return
    }
    addToast('Account created. Welcome to BookSwap.', 'success')
    navigate('/dashboard')
  }

  return (
    <div className="container auth-page">
      <div className="auth-card">
        <h1>Create your BookSwap account</h1>
        <p className="auth-card__helper">Join the community to list books and start exchanges.</p>

        {Object.keys(errors).length > 0 && (
          <p className="form-error-summary">Review the highlighted fields and try again.</p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <TextField
            label="Full name"
            required
            value={fields.name}
            onChange={(event) => updateField('name', event.target.value)}
            error={errors.name}
          />
          <TextField
            label="Email"
            type="email"
            required
            value={fields.email}
            onChange={(event) => updateField('email', event.target.value)}
            error={errors.email}
          />
          <TextField
            label="Password"
            type="password"
            required
            hint="At least 8 characters with uppercase, lowercase, and a number."
            value={fields.password}
            onChange={(event) => updateField('password', event.target.value)}
            error={errors.password}
          />
          <TextField
            label="Confirm password"
            type="password"
            required
            value={fields.confirmPassword}
            onChange={(event) => updateField('confirmPassword', event.target.value)}
            error={errors.confirmPassword}
          />
          <TextField
            label="Neighborhood"
            required
            hint="Used as your default exchange area."
            value={fields.neighborhood}
            onChange={(event) => updateField('neighborhood', event.target.value)}
            error={errors.neighborhood}
          />
          <Button type="submit" variant="primary" className="btn--block">
            Create account
          </Button>
        </form>

        <p className="auth-card__footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
