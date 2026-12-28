import { Link } from 'react-router'
import gymControlLogo from '../../../assets/images/gym-control.svg'

const AuthBrand = () => {
  return (
    <aside className="bg-[#E5892E] text-[#0C0C0A] flex flex-col p-6 md:p-10 lg:p-12">

      
      <Link to="/" className="flex items-center gap-3 self-start">
        <img
          src={gymControlLogo}
          alt=""
          draggable={false}
          className="w-20 h-auto"
        />

        <span className="text-xl font-black">
          GymControl
        </span>
      </Link>

      
      <div className="mt-8 lg:mt-40">

        <h2 className="font-heading text-[clamp(28px,3vw,48px)] font-semibold leading-[1.05] tracking-[-0.05em]">
          Tu gimnasio, más simple y organizado.
        </h2>

        <p className="text-sm md:text-base leading-relaxed mt-6 max-w-[450px]">
          Membresías, asistencias, clientes y reportes en una
          sola plataforma. Simple, rápido y profesional.
        </p>

      </div>

    </aside>
  )
}

export default AuthBrand