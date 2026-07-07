import { useId } from 'react'
import './FormField.css'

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
