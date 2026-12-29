import type { ReactNode } from 'react'
import { X } from 'lucide-react'

import gymControlLogo from '../../../assets/images/gym-control.svg'

type SidebarDrawerProps = {
  id: string
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}

const SidebarDrawer = ({id, isOpen, onClose, children}: SidebarDrawerProps) => {
  return (
    <div
      id={id}
      inert={!isOpen}
      className={`fixed inset-0 z-50 lg:hidden
        ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >

        {/* Overlay */}
        <div
            onClick={onClose}
            aria-hidden="true"
            className={`absolute inset-0 bg-black/50
            transition-opacity duration-300
            motion-reduce:transition-none
            ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Panel lateral */}
        <div
            className={`absolute top-0 left-0 h-dvh
            w-[300px] max-w-[85vw] bg-white
            flex flex-col transition-transform duration-300
            ease-in-out motion-reduce:transition-none
            ${isOpen
                ? 'translate-x-0 shadow-xl'
                : '-translate-x-full'}`}
        >

                {/* Cabecera del Drawer */}
                <div className="flex items-center gap-2 px-4 h-[68px] shrink-0 border-b border-[#E5E5E5]">

                    <img
                        src={gymControlLogo}
                        alt=""
                        className="w-10 h-auto"
                        draggable={false}
                    />

                    <span className="text-xl font-semibold">
                        GymControl
                    </span>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar menú"
                        className="ml-auto p-2 cursor-pointer
                                rounded-md hover:bg-gray-100"
                    >
                        <X size={24} aria-hidden="true" />
                    </button>

                </div>

                {children}

        </div>

    </div>
  )
}

export default SidebarDrawer