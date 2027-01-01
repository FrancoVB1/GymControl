import type { ClientStatus } from '../data/clientData'

type MembershipStatusBadgeProps = {
  status: ClientStatus
}

const MembershipStatusBadge = ({ status }: MembershipStatusBadgeProps) => {

  const isActive = status === 'active'

  return (
    <span className={`rounded-full px-3 py-1 text-[13px] font-medium ${
      isActive
        ? 'bg-[#D1FAE5] text-[#1B9C76]'
        : 'bg-[#FEE4E2] text-[#D92D20]'
    }`}>
      {isActive ? 'Activo' : 'Vencido'}
    </span>
  )
}

export default MembershipStatusBadge