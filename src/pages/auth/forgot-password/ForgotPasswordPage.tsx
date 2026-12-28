import { Link } from 'react-router'
import { ArrowLeft, LockKeyhole } from 'lucide-react'

import ForgotPasswordForm from './components/ForgotPasswordForm'

const ForgotPasswordPage = () => {
  return (
    <div className="w-full max-w-[600px]">


      <div className="flex items-center justify-center
                      w-14 h-14 bg-[#E5892E]/15
                      text-[#AE6521] mb-6">
        <LockKeyhole size={28} aria-hidden="true" />
      </div>


      <h1 className="font-heading text-[clamp(36px,4vw,48px)]
                     font-semibold leading-none
                     tracking-[-0.05em] text-[#0C0C0A]">
        ¿Olvidaste tu contraseña?
      </h1>

      <p className="text-base text-[#787878] mt-3">
        Ingresa el correo electrónico asociado a tu cuenta
        para recuperar tu contraseña.
      </p>


      <div className="mt-10">
        <ForgotPasswordForm />
      </div>


      <Link
        to="/login"
        className="flex items-center justify-center gap-2
                   text-sm font-semibold text-[#AE6521]
                   hover:underline mt-8"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Volver a iniciar sesión
      </Link>

    </div>
  )
}

export default ForgotPasswordPage