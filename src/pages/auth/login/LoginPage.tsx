import LoginForm from './components/LoginForm'

const LoginPage = () => {
  return (
    <div className="w-full max-w-[600px]">


      <div>
        <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-semibold leading-none tracking-[-0.05em] text-[#0C0C0A]">
          Iniciar sesión
        </h1>

        <p className="text-base text-[#787878] mt-3">
          Bienvenido de nuevo.
        </p>
      </div>

      
      <div className="mt-10">
        <LoginForm />
      </div>

    </div>
  )
}

export default LoginPage