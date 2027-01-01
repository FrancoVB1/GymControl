import Avatar from '../../../../components/ui/Avatar/Avatar'
import type { Client } from '../data/clientData'
import MembershipStatusBadge from './MembershipStatusBadge'

type ClientsTableProps = {
  clients: Client[]
}

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(date))
}

const getLastVisitInfo = (lastVisit: string | null) => {

  if (!lastVisit) {
    return {
      label: 'Sin visitas',
      colorClass: 'text-[#787878]'
    }
  }

  const today = new Date().toLocaleDateString('sv-SE', {timeZone: 'America/Lima'})

  const difference = new Date(today).getTime() - new Date(lastVisit).getTime()

  const daysAgo = Math.floor(difference / (1000 * 60 * 60 * 24))

  if (daysAgo === 0) {
    return {
      label: 'Hoy',
      colorClass: 'text-[#1B9C76]'
    }
  }

  if (daysAgo >= 1 && daysAgo <= 7) {
    return {
      label: `Hace ${daysAgo} ${daysAgo === 1 ? 'día' : 'días'}`,
      colorClass: 'text-[#D92D20]'
    }
  }

  return {
    label: formatDate(lastVisit),
    colorClass: 'text-[#787878]'
  }

}

const ClientsTable = ({ clients }: ClientsTableProps) => {
  return (
    <div className="overflow-x-auto">

      <table className="w-full min-w-[900px] text-left
                        border-collapse text-[14px]">

        {/* Cabecera de la tabla */}
        <thead className="bg-[#FAFAFA] border-b border-[#E5E0D8]
                  text-[#787878] text-[12px] uppercase">
          <tr>
            <th scope="col" className="px-5 py-4 font-semibold">
              Cliente
            </th>

            <th scope="col" className="px-5 py-4 font-semibold">
              Sede
            </th>

            <th scope="col" className="px-5 py-4 font-semibold">
              Estado
            </th>

            <th scope="col" className="px-5 py-4 font-semibold">
              Sexo
            </th>

            <th scope="col" className="px-5 py-4 font-semibold">
              Edad
            </th>

            <th scope="col" className="px-5 py-4 font-semibold whitespace-nowrap">
              Última visita
            </th>

            <th scope="col" className="px-5 py-4 font-semibold whitespace-nowrap">
              Miembro desde
            </th>
          </tr>
        </thead>

        {/* Cuerpo de la tabla */}
        <tbody className="divide-y divide-[#F0F0F0]">

          {clients.map(client => {

            const lastVisitInfo = getLastVisitInfo(client.lastVisit)

            return(
            <tr
              key={client.id}
              className="hover:bg-[#F7F4EF] transition-colors duration-200 text-[#787878]"
            >

              {/* Cliente */}
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">

                  <Avatar name={client.name} />

                  <div className="whitespace-nowrap">
                    <p className="font-semibold text-black">
                      {client.name}
                    </p>

                    <p className="text-[12px] text-[#787878]">
                      {client.email}
                    </p>
                  </div>

                </div>
              </td>

              {/* Sede */}
              <td className="px-5 py-4 whitespace-nowrap">
                {client.branch}
              </td>

              {/* Estado */}
              <td className="px-5 py-4">
                <MembershipStatusBadge status={client.status} />
              </td>

              {/* Sexo */}
              <td className="px-5 py-4">
                {client.gender === 'male' ? 'Masculino' : 'Femenino'}
              </td>

              {/* Edad */}
              <td className="px-5 py-4">
                {client.age}
              </td>

              {/* Última visita */}
              <td className={`px-5 py-4 whitespace-nowrap ${lastVisitInfo.colorClass}`}>
                  {lastVisitInfo.label}
              </td>

              {/* Miembro desde */}
              <td className="px-5 py-4 text-[#787878] whitespace-nowrap">
                {formatDate(client.memberSince)}
              </td>

            </tr>
            )
          })}

          {clients.length === 0 && (
            <tr>
              <td
                colSpan={7}
                className="px-5 py-10 text-center text-[#787878]"
              >
                No se encontraron clientes.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  )
}

export default ClientsTable