import { useState } from 'react'

import PasswordInput from '../../../../components/ui/PasswordInput/PasswordInput'
import Button from '../../../../components/ui/Button/Button'

const ResetPasswordForm = () => {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const passwordsMismatch =
    confirmPassword.length > 0 &&
    password !== confirmPassword

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => event.preventDefault()}
    >

      <div className="flex flex-col gap-2">
        <PasswordInput
          variant="auth"
          label="Nueva contraseña"
          name="password"
          placeholder="Ingresa tu nueva contraseña"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={8}
          aria-describedby="password-hint"
          required
        />

        <p id="password-hint" className="text-xs text-[#787878]">
          Mínimo 8 caracteres.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <PasswordInput
          variant="auth"
          label="Confirmar contraseña"
          name="confirmPassword"
          placeholder="Repite tu contraseña"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          aria-invalid={passwordsMismatch}
          aria-describedby={
            passwordsMismatch ? 'password-error' : undefined
          }
          required
        />

        {passwordsMismatch && (
          <p id="password-error" role="alert" className="text-sm text-red-600">
            Las contraseñas no coinciden.
          </p>
        )}
      </div>

      <Button
        variant="auth"
        type="submit"
        className="w-full"
        disabled={
          password.length < 8 ||
          password !== confirmPassword
        }
      >
        Restablecer contraseña
      </Button>

    </form>
  )
}

export default ResetPasswordForm