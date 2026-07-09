import { useId, useState } from 'react'
import './FormField.css'

function EyeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a20.3 20.3 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a20.3 20.3 0 0 1-3.16 4.44" />
      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

function FieldWrapper({ label, error, hint, required, htmlFor, children }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={htmlFor}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {hint && !error && (
        <span className="field__hint" id={`${htmlFor}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="field__error" id={`${htmlFor}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export function TextField({ label, error, hint, required, id, ...rest }) {
  const generatedId = useId()
  const fieldId = id || generatedId
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required} htmlFor={fieldId}>
      <input
        id={fieldId}
        className={`field__control${error ? ' field__control--error' : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        {...rest}
      />
    </FieldWrapper>
  )
}

export function PasswordField({ label, error, hint, required, id, ...rest }) {
  const [visible, setVisible] = useState(false)
  const generatedId = useId()
  const fieldId = id || generatedId
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required} htmlFor={fieldId}>
      <div className="field__password-wrapper">
        <input
          id={fieldId}
          type={visible ? 'text' : 'password'}
          className={`field__control field__control--password${error ? ' field__control--error' : ''}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
          {...rest}
        />
        <button
          type="button"
          className="field__password-toggle"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
    </FieldWrapper>
  )
}

export function TextareaField({ label, error, hint, required, id, ...rest }) {
  const generatedId = useId()
  const fieldId = id || generatedId
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required} htmlFor={fieldId}>
      <textarea
        id={fieldId}
        className={`field__control field__control--textarea${error ? ' field__control--error' : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        {...rest}
      />
    </FieldWrapper>
  )
}

export function SelectField({ label, error, hint, required, id, children, ...rest }) {
  const generatedId = useId()
  const fieldId = id || generatedId
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required} htmlFor={fieldId}>
      <select
        id={fieldId}
        className={`field__control${error ? ' field__control--error' : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        {...rest}
      >
        {children}
      </select>
    </FieldWrapper>
  )
}

export function CheckboxField({ label, id, ...rest }) {
  const generatedId = useId()
  const fieldId = id || generatedId
  return (
    <div className="field field--checkbox">
      <input id={fieldId} type="checkbox" className="field__checkbox" {...rest} />
      <label htmlFor={fieldId}>{label}</label>
    </div>
  )
}
