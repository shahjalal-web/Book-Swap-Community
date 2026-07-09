import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { TextField } from '../components/FormField'
import { Button } from '../components/Button'
import { validateLogin } from '../utils/validators'
import demoAccounts from '../data/sample_users.json'
import './AuthPages.css'

export function LoginPage() {
  const { login, currentUser } = useApp()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [fields, setFields] = useState({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')

  if (currentUser) return <Navigate to="/dashboard" replace />

  function updateField(name, value) {
    setFields((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    const errors = validateLogin(fields)
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }
    setFieldErrors({})

    const result = login(fields)
    if (!result.ok) {
      setFormError(result.error)
      return
    }
    addToast('Signed in successfully.', 'success')
    const redirectTo = location.state?.from?.pathname || '/dashboard'
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="container auth-page">
      <div className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-card__helper">Use a supplied demo account or create a local profile.</p>

        {formError && <p className="form-error-summary" role="alert">{formError}</p>}

        <form onSubmit={handleSubmit} noValidate>
          <TextField
            label="Email"
            type="email"
            required
            value={fields.email}
            onChange={(event) => updateField('email', event.target.value)}
            error={fieldErrors.email}
          />
          <TextField
            label="Password"
            type="password"
            required
            value={fields.password}
            onChange={(event) => updateField('password', event.target.value)}
            error={fieldErrors.password}
          />
          <Button type="submit" variant="primary" className="btn--block">
            Sign in
          </Button>
        </form>

        <p className="auth-card__footer">
          New to BookSwap? <Link to="/register">Create an account</Link>
        </p>

        <details className="auth-card__demo-list">
          <summary>View demo accounts</summary>
          <table>
            <tbody>
              {demoAccounts.map((account) => (
                <tr key={account.id}>
                  <td>{account.name}</td>
                  <td>{account.email}</td>
                  <td>{account.password}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    </div>
  )
}
