export type ClientStatus = 'active' | 'expired'

export type ClientGender = 'male' | 'female'

export type Client = {
  id: number
  name: string
  email: string
  branch: string
  status: ClientStatus
  gender: ClientGender
  age: number
  lastVisit: string | null
  memberSince: string
}

export const clients: Client[] = [
  {
    id: 1,
    name: 'Ana García',
    email: 'agarcia@example.com',
    branch: 'Los Olivos',
    status: 'active',
    gender: 'female',
    age: 28,
    lastVisit: '2026-12-31',
    memberSince: '2026-01-12'
  },
  {
    id: 2,
    name: 'Luis Torres',
    email: 'ltorres@example.com',
    branch: 'San Miguel',
    status: 'active',
    gender: 'male',
    age: 34,
    lastVisit: '2026-12-30',
    memberSince: '2025-03-03'
  },
  {
    id: 3,
    name: 'Diego Ruiz',
    email: 'druiz@example.com',
    branch: 'Los Olivos',
    status: 'active',
    gender: 'male',
    age: 22,
    lastVisit: '2026-12-31',
    memberSince: '2026-04-20'
  },
  {
    id: 4,
    name: 'Sofía Méndez',
    email: 'smendez@example.com',
    branch: 'Comas',
    status: 'expired',
    gender: 'female',
    age: 31,
    lastVisit: '2026-11-26',
    memberSince: '2026-06-05'
  },
  {
    id: 5,
    name: 'Jorge Ramírez',
    email: 'jramirez@example.com',
    branch: 'Los Olivos',
    status: 'active',
    gender: 'male',
    age: 45,
    lastVisit: '2026-12-28',
    memberSince: '2026-07-08'
  },
  {
    id: 6,
    name: 'Valentina Reyes',
    email: 'vreyes@example.com',
    branch: 'San Miguel',
    status: 'active',
    gender: 'female',
    age: 26,
    lastVisit: null,
    memberSince: '2026-12-31'
  }
]