import './Solution.css'
import DashboardCarousel from './DashboardCarousel'
import Roles01 from './Roles01'

import gymManagement from '../../../assets/images/landing/gym-solution-1.jpg'
import gymEquipment from '../../../assets/images/landing/gym-solution-2.jpg'

const photos = [
  {
    image: gymManagement,
    alt: 'Administradora gestionando un gimnasio',
    description: 'Gestiona clientes, pagos y accesos desde una sola plataforma.',
  },
  {
    image: gymEquipment,
    alt: 'Equipamiento de un gimnasio',
    description: 'Conoce la actividad de tu gimnasio y toma mejores decisiones.',
  },
]

const Solution = () => {
  return (
    <section id="software" className="solution-section">

      <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24">

        
        <div>
          <span className="section-label section-label-dark">
            La solución
          </span>

          <h2 className="section-title mt-5 max-w-[760px]">
            Toda la gestión de tu gimnasio en un solo lugar
          </h2>

          <p className="text-base md:text-lg mt-8 max-w-[950px] text-[#3F392F]">
            GymControl conecta las tareas diarias de tu gimnasio
            para que tengas una visión clara de lo que sucede
            en tu negocio.
          </p>
        </div>

        
        <div className="mt-12">
            <DashboardCarousel/>
        </div>

        {/* Roles de la plataforma */}
        <div className="mt-20">
          <Roles01 />
        </div>

        {/* Fotografías complementarias */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-16">
              {photos.map((photo) => (
                <figure key={photo.alt} className="relative overflow-hidden">

                <img
                  src={photo.image}
                  alt={photo.alt}
                  className="w-full h-[260px] lg:h-[300px] object-cover"
                  loading="lazy"
                />

                <figcaption className="solution-photo-caption absolute bottom-4 left-4 right-4 p-4">
                  {photo.description}
                </figcaption>

                </figure>
              ))}

        </div>

      </div>

    </section>
  )
}

export default Solution