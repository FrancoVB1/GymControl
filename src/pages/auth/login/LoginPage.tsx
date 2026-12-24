import { Link } from 'react-router'

const LoginPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">

      <h1 className="text-4xl">
        Iniciar sesión
      </h1>

      <p>Bienvenido a GymControl</p>

      <Link to="/">
        Volver al inicio
      </Link>

    </main>
  )
}

export default LoginPage