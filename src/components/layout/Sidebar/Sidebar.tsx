import { NavLink } from 'react-router'
import { LogOut } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import gymControlLogo from '../../../assets/images/gym-control.svg'

export type SidebarItem = {
  label: string
  to: string
  icon: LucideIcon
  end?: boolean
}

type SidebarProps = {
  items: SidebarItem[]
  footerItems: SidebarItem[]
  onNavigate?: () => void
  showBrand?: boolean
}

type SidebarLinkProps = SidebarItem & {
  onNavigate?: () => void
}

const SidebarLink = ({
  label,
  to,
  icon: Icon,
  end,
  onNavigate
}: SidebarLinkProps) => {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-4 px-3 py-3
         rounded-[10px] text-[18px] font-medium
         transition-colors duration-200
         ${
           isActive
             ? 'bg-[var(--gym-primary-soft)] text-[color:var(--gym-primary-text)]'
             : 'text-[#787878] hover:bg-[#F5F5F5]'
         }`
      }
    >
      <Icon size={24} className="shrink-0" aria-hidden="true" />

      <span>{label}</span>
    </NavLink>
  )
}

const Sidebar = ({
  items,
  footerItems,
  onNavigate,
  showBrand = true
}: SidebarProps) => {
  return (
    <aside className="bg-white flex flex-col flex-1 min-h-0
                      lg:sticky lg:top-0 lg:h-dvh
                      lg:shadow-[8px_4px_15px_1px_#BDBDBD40]">

      {/* Identidad de GymControl */}
      {showBrand && (
        <div className="h-[102px] flex items-center
                        justify-center gap-2
                        border-b border-[#E5E5E5]">

          <img
            src={gymControlLogo}
            alt=""
            draggable={false}
            className="w-12 h-auto"
          />

          <span className="text-[24px] font-semibold text-black">
            GymControl
          </span>

        </div>
      )}

      {/* Navegación principal */}
      <nav className="flex-1 min-h-0 overflow-y-auto px-3 py-4">

        <p className="text-[15px] font-bold
                      text-[#A58C7B] mb-4">
          GENERAL
        </p>

        <div className="flex flex-col gap-2">
          {items.map((item) => (
            <SidebarLink
              key={item.to}
              {...item}
              onNavigate={onNavigate}
            />
          ))}
        </div>

      </nav>

      {/* Navegación inferior */}
      <div className="border-t border-[#E5E5E5]
                      px-3 py-4 flex flex-col gap-2">

        {footerItems.map((item) => (
          <SidebarLink
            key={item.to}
            {...item}
            onNavigate={onNavigate}
          />
        ))}

        <button
          type="button"
          disabled
          className="flex items-center gap-4 px-3 py-3
                     rounded-[10px] text-[18px]
                     font-medium text-[#787878]
                     disabled:cursor-not-allowed"
        >
          <LogOut size={24} aria-hidden="true" />

          <span>Cerrar sesión</span>
        </button>

      </div>

    </aside>
  )
}

export default Sidebar