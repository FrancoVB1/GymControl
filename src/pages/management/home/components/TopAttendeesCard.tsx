import { Crown } from 'lucide-react'
import Card from './Card'
import Avatar from '../../../../components/ui/Avatar/Avatar'

export type TopAttendee = {
  id: number
  name: string
  branch: string
  attendances: number
}

type TopAttendeesCardProps = {
  attendees: TopAttendee[]
}

const TopAttendeesCard = ({ attendees }: TopAttendeesCardProps) => {

  const topAttendees = [...attendees]
    .sort((a, b) => b.attendances - a.attendances)
    .slice(0, 5)

  return (
    <Card>
      <h2 className="text-sm lg:text-lg font-bold text-[#4B473F] mb-5">
        Top asistentes del mes
      </h2>

      <ol className="flex flex-col divide-y divide-[#E5E0D8]">

        {topAttendees.map((attendee, index) => {

          const isTopOne = index === 0

          return (
            <li
              key={attendee.id}
              className="flex items-center gap-3 py-4
                         first:pt-0 last:pb-0"
            >

              {/* Posición */}
              <span className="text-sm font-medium text-[#787878]">
                {index + 1}.
              </span>

              <Avatar name={attendee.name} />

              {/* Información del cliente */}
              <div className="flex-1 min-w-0">

                <div className="flex items-center gap-1.5">

                  <p className={`text-sm lg:text-base font-semibold truncate
                    ${isTopOne
                      ? 'text-[color:var(--gym-primary-text)]'
                      : 'text-black'}`}>
                    {attendee.name}
                  </p>

                  {isTopOne && (
                    <Crown
                      size={18}
                      className="shrink-0 text-[#D4A017] "
                      aria-hidden="true"
                    />
                  )}

                </div>

                <p className="text-xs lg:text-sm text-[#787878]">
                  {attendee.branch}
                </p>

              </div>

              {/* Asistencias */}
              <div className="text-right shrink-0">
                <p className="text-lg font-bold">
                  {attendee.attendances}
                </p>

                <p className="text-xs text-[#787878]">
                  Asistencias
                </p>
              </div>

            </li>
          )
        })}

      </ol>

      {topAttendees.length === 0 && (
        <p className="text-sm text-[#787878]">
          No hay asistencias registradas.
        </p>
      )}
    </Card>
  )
}

export default TopAttendeesCard