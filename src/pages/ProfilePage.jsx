import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { PageHeading } from '../components/PageHeading'
import { TextField, TextareaField } from '../components/FormField'
import { Button } from '../components/Button'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { avatarUrl } from '../utils/assets'
import './ProfilePage.css'

export function ProfilePage() {
  const { currentUser, updateProfile, resetDemoData } = useApp()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const [fields, setFields] = useState({
    name: currentUser.name,
    email: currentUser.email,
    neighborhood: currentUser.neighborhood,
    bio: currentUser.bio || '',
  })
  const [errors, setErrors] = useState({})
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)

  const emailReadOnly = !currentUser.isLocal
  const avatar = avatarUrl(currentUser.avatar)

  function updateField(name, value) {
    setFields((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const result = updateProfile(fields)
    if (!result.ok) {
      setErrors(result.errors)
      return
    }
    setErrors({})
    addToast('Changes saved.', 'success')
  }

  function handleReset() {
    resetDemoData()
    setConfirmResetOpen(false)
    addToast('Demo data has been reset.', 'success')
    navigate('/')
  }

  return (
    <div className="container profile-page">
      <PageHeading title="Profile management" description="Update the details other members see on your listings." />

      <div className="profile-page__layout">
        <section className="profile-card">
          <div className="profile-card__identity">
            {avatar ? (
              <img src={avatar} alt="" className="profile-card__avatar" />
            ) : (
              <div className="profile-card__avatar profile-card__avatar--placeholder" aria-hidden="true">
                {currentUser.name.charAt(0)}
              </div>
            )}
            <div>
              <p className="profile-card__name">{currentUser.name}</p>
              <p className="profile-card__email">{currentUser.email}</p>
            </div>
          </div>

          {Object.keys(errors).length > 0 && (
            <p className="form-error-summary">Review the highlighted fields and try again.</p>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <TextField
              label="Email"
              type="email"
              value={emailReadOnly ? currentUser.email : fields.email}
              disabled={emailReadOnly}
              readOnly={emailReadOnly}
              hint={emailReadOnly ? 'Demo account emails cannot be changed.' : undefined}
              required={!emailReadOnly}
              onChange={emailReadOnly ? undefined : (event) => updateField('email', event.target.value)}
              error={errors.email}
            />
            <TextField
              label="Full name"
              required
              value={fields.name}
              onChange={(event) => updateField('name', event.target.value)}
              error={errors.name}
            />
            <TextField
              label="Neighborhood"
              required
              value={fields.neighborhood}
              onChange={(event) => updateField('neighborhood', event.target.value)}
              error={errors.neighborhood}
            />
            <TextareaField
              label="Bio"
              hint="Up to 220 characters."
              maxLength={220}
              value={fields.bio}
              onChange={(event) => updateField('bio', event.target.value)}
              error={errors.bio}
            />
            <Button type="submit" variant="primary">
              Save changes
            </Button>
          </form>
        </section>

        <section className="profile-card profile-card--danger">
          <h2>Reset demo data</h2>
          <p>
            Restore the original BookSwap sample records, remove any books or accounts you created locally, and sign
            out.
          </p>
          <Button variant="destructive" onClick={() => setConfirmResetOpen(true)}>
            Reset demo data
          </Button>
        </section>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset all demo data?"
        description="This restores the supplied sample records, removes any local changes, and signs you out. This cannot be undone."
        confirmLabel="Reset demo data"
        onConfirm={handleReset}
        onClose={() => setConfirmResetOpen(false)}
      />
    </div>
  )
}
