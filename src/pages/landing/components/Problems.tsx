import problemsGym from '../../../assets/images/landing/problems-gym.webp'
import './Problems.css'


const problems = [
  {
    title: 'Asistencias sin control',
    description: 'Registros manuales e información poco precisa.',
  },
  {
    title: 'Membresías sin seguimiento',
    description: 'Pagos pendientes y renovaciones olvidadas.',
  },
  {
    title: 'Clientes desorganizados',
    description: 'Información dispersa y difícil de consultar.',
  },
  {
    title: 'Aforo desconocido',
    description: 'Sin datos de entrada, no hay una lectura clara de la ocupación del gimnasio.',
  },
  {
    title: 'Horas pico desconocidas',
    description: 'Dificultad para anticipar la demanda.',
  },
  {
    title: 'Decisiones sin datos',
    description: 'Gestionar sin conocer las tendencias del negocio.',
  },
]


const Problems = () => {
  return (
    <section id="control" className="problems-section">

      <div className="grid grid-cols-1 lg:grid-cols-[42%_58%] lg:min-h-[850px]">

            {/* Columna izquierda */}
            <div className="relative min-h-[350px] lg:min-h-0">

                <img
                    src={problemsGym}
                    alt="Equipamiento de un gimnasio"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                />

            </div>

            {/* Columna derecha */}
            <div className="px-6 py-12 lg:pl-[5vw] lg:pr-[7.5vw] lg:py-24">

                <span className="section-label">
                    Problemas que resuelve
                </span>

                <h2 className="section-title mt-5">
                    Cuando el control es manual, el negocio pierde señal.
                </h2>

                {/* Cuadrícula de problemas */}
                <div className="problems-grid grid grid-cols-1 sm:grid-cols-2 gap-px mt-12">

                    {problems.map((problem) => (
                        <div
                            key={problem.title}
                            className="problem-card p-6 min-h-[170px]"
                        >

                            <h3 className="problem-card-title">{problem.title}</h3>

                            <p className="problem-card-description mt-3">{problem.description}</p>
                            
                        </div>
                    ))}

                </div>

            </div>

      </div>

    </section>
  )
}

export default Problems