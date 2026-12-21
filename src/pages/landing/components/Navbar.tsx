import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import gymControlLogo from '../../../assets/images/gym-control.svg'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { name: 'Control', href: '#control' },
    { name: 'Software', href: '#software' },
    { name: 'Alta de clientes', href: '#como-funciona' },
    { name: 'Roles', href: '#roles' },
    { name: 'Contacto', href: '#contacto' },
  ]

  return (
    <header className="bg-[#EDE7D9] border-b border-[#BFB7A8]">

      <nav className="max-w-[1280px] mx-auto px-6">

        <div className="flex items-center justify-between gap-6 py-4">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3 pr-3 shrink-0">
            <img
              src={gymControlLogo}
              alt=""
              className="w-26 h-20"
            />

            <span className="text-lg font-black text-[#0C0C0A]">
              GymControl
            </span>
          </a>

          {/* Navegación Desktop */}
          <ul className="hidden xl:flex items-center gap-8 text-[14px] font-bold text-[#3F392F]">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-[#E5892E] transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Botones Desktop */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <a
              href="/login"
              className="btn-outline inline-flex items-center"
            >
              Iniciar sesión
            </a>

            <a
              href="#contacto"
              className="btn-primary inline-flex items-center"
            >
              Solicitar activación
            </a>
          </div>

          {/* Botón hamburguesa */}
          <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden relative w-11 h-11 flex items-center justify-center cursor-pointer text-[#0C0C0A]"
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <Menu
                size={28}
                aria-hidden="true"
                className={`absolute transition-all duration-300 ease-in-out
                  ${isOpen
                    ? 'rotate-90 scale-0 opacity-0'
                    : 'rotate-0 scale-100 opacity-100'
                  }`}
              />

              <X
                size={28}
                aria-hidden="true"
                className={`absolute transition-all duration-300 ease-in-out
                  ${isOpen
                    ? 'rotate-0 scale-100 opacity-100'
                    : '-rotate-90 scale-0 opacity-0'
                  }`}
              />
          </button>

        </div>

        {/* Menú Mobile */}
        <div
          id="mobile-menu"
          inert={!isOpen}
          className={`xl:hidden grid transition-all duration-300 ease-in-out
            ${isOpen
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
            }`}
        >
          <div className="overflow-hidden min-h-0">
            <div className="border-t border-[#BFB7A8] pb-6">

              {/* Enlaces Mobile */}
              <ul className="flex flex-col text-[15px] font-bold text-[#3F392F]">
                {links.map((link) => (
                  <li
                    key={link.href}
                    className="border-b border-[#BFB7A8]"
                  >
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block py-4 hover:text-[#E5892E] transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Botones Mobile */}
              <div className="flex flex-col gap-3 mt-6">
                <a
                  href="/login"
                  className="btn-outline text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Iniciar sesión
                </a>

                <a
                  href="#contacto"
                  className="btn-primary text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Solicitar activación
                </a>
              </div>

            </div>
          </div>
        </div>
        

      </nav>

    </header>
  )
}

export default Navbar