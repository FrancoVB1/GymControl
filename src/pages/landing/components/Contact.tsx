import './Contact.css'
import ContactForm from './ContactForm'


const steps = [
  {
    title: 'Cuéntanos sobre tu gimnasio.',
    description: 'Completa el formulario con los datos de tu negocio.',
  },
  {
    title: 'Nos ponemos en contacto contigo.',
    description: 'Te orientamos y preparamos tu acceso a la plataforma.',
  },
  {
    title: 'Comienza a gestionar con GymControl.',
    description: 'Configura tus planes, incorpora clientes y toma el control de tu operación.',
  },
]


const Contact = () => {
  return (
    <section id="contacto" className="contact-section">

      <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12">

        {/* Columna izquierda */}
        <div className="min-w-0">

                <span className="section-label section-label-dark">
                    Da el siguiente paso
                </span>

                <h2 className="section-title mt-5">
                    Empieza a gestionar mejor tu gimnasio.
                </h2>

                <p className="text-base md:text-lg mt-8 text-[#3F392F]">
                    Da el primer paso hacia una gestión más
                    organizada de tu negocio.
                </p>

                {/* Pasos de activación */}
                <ol className="mt-12">

                        {steps.map((step, index) => (
                            <li
                            key={step.title}
                            className="contact-step flex items-center gap-4 py-4"
                            >

                                <span className="contact-step-number flex items-center justify-center shrink-0">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <div>
                                    <h3 className="contact-step-title">
                                    {step.title}
                                    </h3>

                                    <p className="contact-step-description mt-1">
                                    {step.description}
                                    </p>
                                </div>

                            </li>
                        ))}

                </ol>

        </div>

        {/* Columna derecha */}
        <div className="min-w-0">

          <ContactForm/>

        </div>

      </div>

    </section>
  )
}

export default Contact