import type { ExpiringMembership } from '../components/ExpiringMembershipsCard'
import type { BranchMembers } from '../components/MembersByBranchCard'
import type { TopAttendee } from '../components/TopAttendeesCard'

export const expiringMemberships: ExpiringMembership[] = [
  {
    id: 1,
    name: 'Alex Cremento',
    branch: 'Los Olivos',
    daysRemaining: 2
  },
  {
    id: 2,
    name: 'Zoyla Becerra',
    branch: 'San Miguel',
    daysRemaining: 3
  },
  {
    id: 3,
    name: 'Alex Plosivo',
    branch: 'San Miguel',
    daysRemaining: 4
  },
  {
    id: 4,
    name: 'Ana Tomía',
    branch: 'Comas',
    daysRemaining: 6
  },
  {
    id: 5,
    name: 'Elba Zurita',
    branch: 'Comas',
    daysRemaining: 7
  }
]


export const membersByBranch: BranchMembers[] = [
  {
    id: 1,
    name: 'Los Olivos',
    members: 42
  },
  {
    id: 2,
    name: 'San Miguel',
    members: 31
  },
  {
    id: 3,
    name: 'Comas',
    members: 18
  },
  {
    id: 4,
    name: 'San Juan de Lurigancho',
    members: 0
  }
]


export const topAttendees: TopAttendee[] = [
  {
    id: 1,
    name: 'Alex Cremento',
    branch: 'Los Olivos',
    attendances: 26
  },
  {
    id: 2,
    name: 'Zoyla Becerra',
    branch: 'San Miguel',
    attendances: 24
  },
  {
    id: 3,
    name: 'Alex Plosivo',
    branch: 'San Miguel',
    attendances: 21
  },
  {
    id: 4,
    name: 'Ana Tomía',
    branch: 'Comas',
    attendances: 19
  },
  {
    id: 5,
    name: 'Elba Zurita',
    branch: 'Comas',
    attendances: 17
  }
]


export type BranchMetrics = {
  branch: string
  current: number
  capacity: number
  entriesToday: number
  entriesYesterday: number
  monthlyRevenue: number
  previousMonthlyRevenue: number
  expiringMemberships: number
}

export const branchMetrics: BranchMetrics[] = [
  {
    branch: 'Los Olivos',
    current: 14,
    capacity: 25,
    entriesToday: 40,
    entriesYesterday: 38,
    monthlyRevenue: 1210,
    previousMonthlyRevenue: 1120,
    expiringMemberships: 3
  },
  {
    branch: 'San Miguel',
    current: 11,
    capacity: 20,
    entriesToday: 28,
    entriesYesterday: 26,
    monthlyRevenue: 950,
    previousMonthlyRevenue: 880,
    expiringMemberships: 3
  },
  {
    branch: 'Comas',
    current: 7,
    capacity: 15,
    entriesToday: 18,
    entriesYesterday: 17,
    monthlyRevenue: 640,
    previousMonthlyRevenue: 593,
    expiringMemberships: 3
  },
  {
    branch: 'Lauterbrunnen',
    current: 0,
    capacity: 0,
    entriesToday: 0,
    entriesYesterday: 0,
    monthlyRevenue: 0,
    previousMonthlyRevenue: 0,
    expiringMemberships: 0
  }
]