import Input from '../../../../components/ui/Input/Input'
import Button from '../../../../components/ui/Button/Button'

const ForgotPasswordForm = () => {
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

      <Button
        variant="auth"
        type="submit"
        className="w-full"
      >
        Enviar enlace de recuperación
      </Button>

    </form>
  )
}

export default ForgotPasswordForm