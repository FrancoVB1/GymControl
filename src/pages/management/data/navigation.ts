import {
  House,
  UserRound,
  ChartNoAxesCombined,
  QrCode,
  Settings
} from 'lucide-react'

import type { SidebarItem } from '../../../components/layout/Sidebar/Sidebar'

export const managementNavItems: SidebarItem[] = [
  {
    label: 'Home',
    to: '/management',
    icon: House,
    end: true
  },
  {
    label: 'Clientes',
    to: '/management/clients',
    icon: UserRound
  },
  {
    label: 'Dashboards',
    to: '/management/dashboard',
    icon: ChartNoAxesCombined
  },
  {
    label: 'Código QR',
    to: '/management/attendance',
    icon: QrCode
  }
]

export const managementFooterItems: SidebarItem[] = [
  {
    label: 'Configuración',
    to: '/management/settings',
    icon: Settings
  }
]