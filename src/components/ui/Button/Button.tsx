import type { ComponentPropsWithoutRef } from 'react'

import './Button.css'

type ButtonVariant = 'auth'

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant
}

const Button = ({
  variant = 'auth',
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) => {
  return (
    <button
      {...rest}
      type={type}
      className={`ui-button ui-button--${variant} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button