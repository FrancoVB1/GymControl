import { useState, type SubmitEvent } from 'react'
import './ContactForm.css'

const ContactForm = () => {

  const [message, setMessage] = useState('')

const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('El envío todavía no está habilitado.')
}

  return (
    <form
      className="contact-form p-6 md:p-8"
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
    >

      {/* Encabezado */}
      <div className="flex flex-wrap justify-between items-start gap-3 mb-6">

        <h3 id="contact-form-title" className="section-title text-[36px]">
          Solicita tu acceso
        </h3>

        <span className="section-label">
          GymControl
        </span>

      </div>

      {/* Campos del formulario */}
      <div className="flex flex-col gap-5">

        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className="contact-form-label">
            Nombre completo
          </label>

          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Ej. Carlos Ramírez"
            autoComplete="name"
            className="contact-form-input"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="contact-form-label">
            Teléfono
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Ej. 987 654 321"
            autoComplete="tel"
            className="contact-form-input"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="contact-form-label">
            Correo electrónico
          </label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="correo@ejemplo.com"
            autoComplete="email"
            className="contact-form-input"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="gymName" className="contact-form-label">
            Nombre del gimnasio
          </label>

          <input
            id="gymName"
            name="gymName"
            type="text"
            placeholder="Ej. Gimnasio Central"
            autoComplete="organization"
            className="contact-form-input"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="details" className="contact-form-label">
            Cuéntanos un poco más (opcional)
          </label>

          <textarea
            id="details"
            name="details"
            placeholder="Cantidad de clientes, necesidades, consultas..."
            className="contact-form-input min-h-[150px] resize-y"
          />
        </div>

        <button
          type="submit"
          className="btn-primary w-full"
        >
          Solicitar acceso
        </button>

        {message && (
          <p role="status" className="text-sm">
            {message}
          </p>
        )}

      </div>

    </form>
  )
}

export default ContactForm