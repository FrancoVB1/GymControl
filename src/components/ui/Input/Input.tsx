import { useId } from 'react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import './Input.css'

type InputVariant = 'auth' | 'default'

export type InputProps = ComponentPropsWithoutRef<'input'> & {
  label?: string
  variant?: InputVariant
  startAdornment?: ReactNode
  endAdornment?: ReactNode
}

const Input = ({
  label,
  variant = 'auth',
  id,
  className = '',
  startAdornment,
  endAdornment,
  ...rest
}: InputProps) => {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={`ui-field ui-field--${variant}`}>

      {label && (
        <label htmlFor={inputId} className="ui-label">
          {label}
        </label>
      )}

      <div className="relative">

        {startAdornment && (
          <div className="ui-input-start-adornment">
            {startAdornment}
          </div>
        )}

        <input
          {...rest}
          id={inputId}
          className={`ui-input ${
            startAdornment ? 'ui-input--with-start-adornment' : ''
          } ${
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