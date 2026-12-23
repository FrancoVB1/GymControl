import gymControlLogo from '../../../assets/images/gym-control.svg'
import { navLinks } from '../data/navigation'

const Footer = () => {
  return (
    <footer className="bg-(--color-cream) text-(--color-black)">

      <div className="max-w-[1280px] mx-auto px-6">

    
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-8 border-t border-(--color-border)">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <img
              src={gymControlLogo}
              alt=""
              className="w-10 h-10 object-contain"
            />

            <span className="font-body text-lg font-black">
              GymControl
            </span>
          </a>

          {/* Navegación */}
          <nav
            aria-label="Navegación del pie de página"
            className="flex flex-wrap justify-center gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm font-bold text-[#3F392F] hover:text-(--color-primary-dark) transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

        </div>


        <div className="flex flex-col md:flex-row items-center justify-between gap-3 py-6 border-t border-(--color-border) font-body text-xs text-[#756B5D] text-center md:text-left">

          <p>
            © {new Date().getFullYear()} GymControl.
          </p>

          <p>
            Software de gestión para gimnasios.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer