import './Solution.css'
import DashboardCarousel from './DashboardCarousel'

const Solution = () => {
  return (
    <section id="software" className="solution-section">

      <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24">

        {/* Encabezado */}
        <div>
          <h2 className="section-title max-w-[760px]">
            Toda la gestión de tu gimnasio en un solo lugar
          </h2>

          <p className="text-base md:text-lg mt-8 max-w-[950px] text-[#3F392F]">
            GymControl conecta las tareas diarias de tu gimnasio
            para que tengas una visión clara de lo que sucede
            en tu negocio.
          </p>
        </div>

        {/* Carrusel del dashboard */}
        <div className="mt-16">
            <DashboardCarousel/>
        </div>

        {/* Fotografías complementarias */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">

        </div>

      </div>

    </section>
  )
}

export default Solution