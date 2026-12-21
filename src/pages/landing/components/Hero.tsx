import heroGym from '../../../assets/images/landing/hero-gym.webp'
import './Hero.css'
import Marquee from './Marquee'

const clients = [
  { name: 'Camila R.', status: 'Ingreso validado' },
  { name: 'Jorge P.', status: 'Membresía activa' },
  { name: 'Ana M.', status: 'Pago pendiente' },
]

const Hero = () => {
  return (
    <section className="hero-background">

      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[60%_40%] min-h-[850px]">

        {/* Columna izquierda */}
        <div className="flex flex-col items-start py-10 lg:pr-8 min-w-0 [container-type:inline-size]">

                <span className="section-label section-label-dark">
                    Software de gestión para gimnasios
                </span>

                <h1 className="section-title uppercase text-[clamp(28px,14cqi,118px)] leading-[0.97] tracking-[-0.10em] text-(--color-black) mt-12 lg:mt-24">
                    <span className="block">
                    Dedícate a
                    </span>

                    <span className="block">
                    Hacer crecer
                    </span>

                    <span className="block font-accent italic tracking-[-0.05em] text-(--color-primary)">
                    Tu gimnasio
                    </span>
                </h1>

                <p className="hero-description text-base md:text-xl mt-10">
                    Organiza tus clientes, controla la asistencia,
                    administra membresías y conoce mejor tu negocio
                    desde una sola plataforma.
                </p>

                {/* Botones */}
                <div className="flex flex-wrap gap-4 mt-12 lg:mt-24">

                    <a href="#contacto" className="btn-dark">
                    Activar mi gimnasio
                    </a>

                    <a href="#software" className="btn-outline">
                    Conocer más
                    </a>

                </div>

        </div>

        {/* Columna derecha */}
        <div className="min-w-0 py-8 pb-16">

                <div className="relative">

                    <img
                    src={heroGym}
                    alt="Interior del gimnasio"
                    className="w-full h-[460px] lg:h-[640px] object-cover"
                    />

                    {/* Tarjeta de clientes */}
                    <div className="hero-client-card absolute -bottom-6 left-0 z-20 w-[90%] sm:w-[75%] p-4 shadow-2xl">

                        {clients.map((client) => (
                            <div
                            key={client.name}
                            className="hero-client-row flex items-center justify-between gap-3 py-3"
                            >
                            <span className="hero-client-name">
                                {client.name}
                            </span>

                            <span className="hero-client-status">
                                {client.status}
                            </span>
                            </div>
                        ))}
                    </div>

                </div>
        </div>

      </div>

      <Marquee/>
    </section>
  )
}

export default Hero