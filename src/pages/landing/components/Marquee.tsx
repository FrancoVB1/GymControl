import './Marquee.css'

const features = [
  { title: 'Asistencia', description: 'por QR' },
  { title: 'Membresías', description: 'visibles' },
  { title: 'Pagos', description: 'ordenados' },
  { title: 'Aforo', description: 'en tiempo real' },
  { title: 'Reportes', description: 'de gestión' },
  { title: 'Clientes', description: 'organizados' },
]

const Marquee = () => {
  return (
    <div className="feature-marquee overflow-hidden py-5">

        <div className="feature-marquee-track">

            {[0, 1].map((group) => (
                    <div
                        key={group}
                        className="feature-marquee-group flex items-center gap-10 pr-10"
                        aria-hidden={group === 1}
                    >

                        {features.map((feature) => (
                        <span
                            key={feature.title}
                            className="feature-marquee-item whitespace-nowrap"
                        >

                                <span className="feature-marquee-accent">
                                {feature.title}
                                </span>
                                
                                {' '}
                                {feature.description}
                        </span>
                        ))}
                    </div>
            ))}
        </div>


    </div>
  )
}

export default Marquee