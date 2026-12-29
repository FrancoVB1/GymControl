import { Menu} from 'lucide-react'
import gymControlLogo from '../../../assets/images/gym-control.svg'

type HeaderProps = {
  title: string
  subtitle?: string
  userName: string
  roleLabel: string
  menuOpen?: boolean
  menuId?: string
  onMenuClick?: () => void
}

const Header = ({
  title,
  subtitle,
  userName,
  roleLabel,
  menuOpen = false,
  menuId,
  onMenuClick
}: HeaderProps) => {

  const initials = userName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')

  return (
    <header className="bg-white min-h-[68px] lg:min-h-[102px]
                       flex items-center justify-between
                       gap-2 lg:gap-4 px-4 lg:px-6 py-3
                       xl:pl-[88px] xl:pr-16
                       shadow-[5px_4px_4px_0.2px_#D2D2D240]">

      {/* Información del gimnasio */}
      <div className="flex items-center gap-2 min-w-0">

        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            className="lg:hidden size-9 shrink-0 flex
                       items-center justify-center
                       border border-[#D2D2D2] rounded-md
                       cursor-pointer"
          >
          
          <Menu size={20} aria-hidden="true" />

          </button>
        )}

        <img
          src={gymControlLogo}
          alt=""
          draggable={false}
          className="lg:hidden w-7 h-auto shrink-0"
        />

        <div className="min-w-0">
          <p className="text-sm lg:text-xl xl:text-[32px]
                        font-bold text-black truncate">
            {title}
          </p>

          {subtitle && (
            <p className="text-xs lg:text-base
                          text-[#787878] truncate">
              {subtitle}
            </p>
          )}
        </div>

      </div>

      {/* Información del usuario */}
      <div className="flex items-center gap-2 lg:gap-4 min-w-0">

        <div className="text-right min-w-0">
          <p className="text-xs lg:text-base xl:text-[29px]
                        font-bold text-black truncate">
            {userName}
          </p>

          <p className="text-[10px] lg:text-sm xl:text-xl
                        text-[#787878] truncate">
            {roleLabel}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center
                     size-8 lg:size-12 xl:size-[68px]
                     shrink-0 rounded-full
                     bg-[var(--gym-primary,#E5892E)]
                     text-[color:var(--gym-primary-foreground,#0C0C0A)]
                     text-xs lg:text-xl xl:text-[29px]
                     font-semibold"
        >
          {initials}
        </div>

      </div>

    </header>
  )
}

export default Header