import { useState, useCallback } from 'react'
import { Outlet } from 'react-router'

import Sidebar from '../components/layout/Sidebar/Sidebar'
import Header from '../components/layout/Header/Header'
import SidebarDrawer from '../components/layout/SidebarDrawer/SidebarDrawer'

import {
  managementNavItems,
  managementFooterItems
} from '../pages/management/data/navigation'

const ManagementLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const openMenu = () => setIsMenuOpen(true)
  const closeMenu = useCallback(() => {
    setIsMenuOpen(false)
  }, [])

  return (
    <div className="app-layout min-h-dvh bg-[var(--app-background)] grid
                    lg:grid-cols-[252px_minmax(0,1fr)]
                    [--gym-primary:#E5892E]
                    [--gym-primary-soft:#F6D8AE]
                    [--gym-primary-text:#8D4916]
                    [--gym-primary-foreground:#0C0C0A]
                    [--app-background:#F7F4EF]">

      {/* Sidebar de escritorio */}
      <div className="hidden lg:block">
         <Sidebar items={managementNavItems} footerItems={managementFooterItems} />
      </div>

      <div className="min-w-0 flex flex-col">

        <Header
          title="BerliGym"
          subtitle="Los Olivos"
          userName="Paca Garte"
          roleLabel="Administrador"
          menuOpen={isMenuOpen}
          menuId="management-menu"
          onMenuClick={openMenu}
        />

        {/* Sidebar móvil */}
        <SidebarDrawer
          id="management-menu"
          isOpen={isMenuOpen}
          onClose={closeMenu}
        >
              <Sidebar items={managementNavItems} footerItems={managementFooterItems} 
              showBrand={false} onNavigate={closeMenu}/>
              
        </SidebarDrawer>

        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default ManagementLayout