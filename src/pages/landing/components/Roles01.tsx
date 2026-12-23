import {
  ChartNoAxesCombined,
  Monitor,
  Smartphone,
  Check,
} from 'lucide-react'

import './Roles01.css'

const roles = [
  {
    title: 'Dueño',
    description: 'Supervisa el negocio y conoce su rendimiento.',
    icon: ChartNoAxesCombined,
    features: [
      'Estadísticas del gimnasio',
      'Planes y membresías',
      'Gestión del equipo',
    ],
  },
  {
    title: 'Administrador',
    description: 'Organiza las operaciones diarias del gimnasio.',
    icon: Monitor,
    features: [
      'Gestión de clientes',
      'Control de pagos',
      'Registro de asistencias',
    ],
  },
  {
    title: 'Cliente',
    description: 'Accede a su información personal y al gimnasio.',
    icon: Smartphone,
    features: [
      'Código QR personal',
      'Estado de membresía',
      'Información personal',
    ],
  },
]

const Roles = () => {
  return (
    <section id="roles">

      {/* Encabezado */}
      <span className="section-label section-label-dark">
        Una plataforma, diferentes roles
      </span>

      <h3 className="section-title text-[clamp(28px,3vw,42px)] mt-5">
        Cada persona tiene su lugar dentro de tu gimnasio.
      </h3>

      {/* Tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">

        {roles.map((role) => (
          <article
            key={role.title}
            className="role-card flex flex-col p-6 lg:p-8"
          >

            <role.icon
              size={38}
              strokeWidth={1.8}
              className="text-(--color-primary)"
              aria-hidden="true"
            />

            <h4 className="role-title mt-5">
              {role.title}
            </h4>

            <p className="role-description mt-4 flex-1">
              {role.description}
            </p>

            <div className="role-divider my-6" />

           
            <ul className="flex flex-col gap-4">

              {role.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3"
                >
                  <Check
                    size={18}
                    strokeWidth={2}
                    className="text-(--color-primary) shrink-0"
                    aria-hidden="true"
                  />

                  <span className="role-feature">
                    {feature}
                  </span>
                </li>
              ))}

            </ul>

          </article>
        ))}

      </div>

    </section>
  )
}

export default Roles