import { forwardRef } from 'react'
import './Button.css'

export const Button = forwardRef(function Button(
  { variant = 'primary', type = 'button', className = '', children, ...rest },
  ref
) {
  const classes = `btn btn--${variant}${className ? ` ${className}` : ''}`
  return (
    <button ref={ref} type={type} className={classes} {...rest}>
      {children}
    </button>
  )
})
