import Card from './Card'
import Avatar from '../../../../components/ui/Avatar/Avatar'

export type ExpiringMembership = {
  id: number
  name: string
  branch: string
  daysRemaining: number
}

type ExpiringMembershipsCardProps = {
  memberships: ExpiringMembership[]
}

const ExpiringMembershipsCard = ({memberships}: ExpiringMembershipsCardProps) => {
  return (
    <Card>

      <h2 className="text-sm lg:text-lg font-bold
                     text-[#4B473F] mb-5">
        Próximos a vencer
      </h2>

      <ul className="flex flex-col divide-y divide-[#E5E0D8]">

        {memberships.map((membership) => {

          const isUrgent = membership.daysRemaining <= 3

          return (
            <li key={membership.id} className="flex items-center gap-3 py-4 first:pt-0 last:pb-0">

              {/* Avatar */}
              <Avatar name={membership.name}/>

              {/* Información del cliente */}
              <div className="flex-1 min-w-0">
                  <p className="text-sm lg:text-base font-semibold truncate">
                    {membership.name}
                  </p>

                  <p className="text-xs lg:text-sm text-[#787878]">
                    {membership.branch}
                  </p>
              </div>

              {/* Días restantes */}
              <span
                className={`shrink-0 rounded-full px-3 py-1
                            text-xs font-medium
                  ${isUrgent
                    ? 'bg-[#FFE0E0] text-[#B63D3D]'
                    : 'bg-[#FCEADA] text-[#A65320]'}`}
              >
                  {membership.daysRemaining} días
              </span>

            </li>
          )
        })}

        {memberships.length === 0 && (
          <li className="text-sm text-[#787878]">
            No hay membresías próximas a vencer.
          </li>
        )}

      </ul>

    </Card>
  )
}

export default ExpiringMembershipsCard