import { Link } from 'react-router'
import { MapPin, Contact, LogIn } from 'lucide-react'

const registerSteps = [
  {
    icon: MapPin,
    title: 'Acércate a tu gimnasio',
    description: 'Visita la recepción de un gimnasio afiliado a GymControl.'
  },
  {
    icon: Contact,
    title: 'Solicita tu registro',
    description: 'Presenta tu DNI y el administrador creará tu cuenta.'
  },
  {
    icon: LogIn,
    title: 'Inicia sesión',
    description: 'Accede a la plataforma con las credenciales asignadas.'
  }
]

const RegisterPage = () => {
  return (
    <div className="w-full max-w-[600px]">

      {/* Encabezado */}
      <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-semibold leading-none tracking-[-0.05em] text-[#0C0C0A]">
        ¿Cómo obtener una cuenta?
      </h1>

      <p className="text-base text-[#787878] mt-3">
        Comienza a utilizar GymControl a través de tu gimnasio.
      </p>

      {/* Pasos de registro */}
      <div className="flex flex-col gap-8 mt-10">

        {registerSteps.map((step) => (
          <div key={step.title} className="flex items-start gap-4">

            <div className="flex items-center justify-center
                            shrink-0 w-12 h-12 bg-[#E5892E]/15
                            text-[#AE6521]">
              <step.icon size={24} aria-hidden="true" />
            </div>

            <div>
              <h2 className="text-base font-bold text-[#0C0C0A]">
                {step.title}
              </h2>

              <p className="text-sm text-[#787878] mt-1">
                {step.description}
              </p>
            </div>

          </div>
        ))}

      </div>

      {/* Regresar al Login */}
      <Link
        to="/login"
        className="ui-button ui-button--auth w-full mt-10"
      >
        Ir a iniciar sesión
      </Link>

      {/* Afiliación de gimnasios */}
      <p className="text-center text-sm mt-6">
        ¿Tienes un gimnasio?{' '}
        <a
          href="/#contacto"
          className="font-semibold text-[#9A4F16] hover:underline"
        >
          Afília tu gimnasio
        </a>
      </p>

    </div>
  )
}

export default RegisterPage