import { useId } from 'react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import './Input.css'

type InputVariant = 'auth'

export type InputProps = ComponentPropsWithoutRef<'input'> & {
  label: string
  variant?: InputVariant
  endAdornment?: ReactNode
}

const Input = ({
  label,
  variant = 'auth',
  id,
  className = '',
  endAdornment,
  ...rest
}: InputProps) => {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={`ui-field ui-field--${variant}`}>

      <label htmlFor={inputId} className="ui-label">
        {label}
      </label>

      <div className="relative">

        <input
          {...rest}
          id={inputId}
          className={`ui-input ${
            endAdornment ? 'ui-input--with-adornment' : ''
          } ${className}`}
        />

        {endAdornment && (
          <div className="ui-input-adornment">
            {endAdornment}
          </div>
        )}

      </div>

    </div>
  )
}

export default Input