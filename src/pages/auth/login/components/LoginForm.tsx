import Input from '../../../../components/ui/Input/Input'
import PasswordInput from '../../../../components/ui/PasswordInput/PasswordInput'
import Button from '../../../../components/ui/Button/Button'
import { Link } from 'react-router'

const LoginForm = () => {
  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => event.preventDefault()}
    >

      <Input
        variant="auth"
        label="Correo electrónico"
        name="email"
        type="email"
        placeholder="correo@ejemplo.com"
        autoComplete="email"
        required
      />

      <PasswordInput
        variant="auth"
        label="Contraseña"
        name="password"
        placeholder="Ingresa tu contraseña"
        autoComplete="current-password"
        required
      />

      <div className="text-right">
        <Link
          to="/forgot-password"
          className="text-sm font-semibold text-[#AE6521]
                    hover:underline"
        >
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button
        variant="auth"
        type="submit"
        className="w-full mt-4"
      >
        Iniciar sesión
      </Button>

      <p className="text-center text-sm">
        ¿No tienes cuenta?{' '}

        <Link
          to="/register"
          className="font-semibold text-[#AE6521] hover:underline"
        >
          Crear cuenta
        </Link>
      </p>

    </form>
  )
}

export default LoginForm