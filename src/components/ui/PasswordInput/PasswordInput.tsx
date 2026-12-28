import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

import Input from '../Input/Input'
import type { InputProps } from '../Input/Input'

type PasswordInputProps = Omit<
  InputProps,
  'type' | 'endAdornment'
>

const PasswordInput = (props: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <Input
      {...props}
      type={showPassword ? 'text' : 'password'}
      endAdornment={
        <button
          type="button"
          onClick={() => setShowPassword((previous) => !previous)}
          aria-label={
            showPassword
              ? 'Ocultar contraseña'
              : 'Mostrar contraseña'
          }
          disabled={props.disabled}
          className="flex items-center justify-center w-8 h-8
                     cursor-pointer text-[#787878]
                     hover:text-[#0C0C0A] disabled:cursor-not-allowed"
        >
          {showPassword
            ? <EyeOff size={20} aria-hidden="true" />
            : <Eye size={20} aria-hidden="true" />
          }
        </button>
      }
    />
  )
}

export default PasswordInput