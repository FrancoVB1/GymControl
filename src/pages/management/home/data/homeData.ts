import type { ExpiringMembership } from '../components/ExpiringMembershipsCard'
import type { BranchMembers } from '../components/MembersByBranchCard'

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