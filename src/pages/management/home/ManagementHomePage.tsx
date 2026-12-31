import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

import MetricCard from './components/MetricCard'
import OccupancyCard from './components/OccupancyCard'
import ExpiringMembershipsCard from './components/ExpiringMembershipsCard'
import MembersByBranchCard from './components/MembersByBranchCard'
import TopAttendeesCard from './components/TopAttendeesCard'
import AddClientButton from '../components/AddClientButton'

import {
  expiringMemberships,
  membersByBranch,
  topAttendees,
  branchMetrics
} from './data/homeData'

const ManagementHomePage = () => {

  const currentDate = new Intl.DateTimeFormat('es-PE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'America/Lima'
  }).format(new Date())

  const [selectedBranch, setSelectedBranch] = useState('all')

  const filteredMemberships = selectedBranch === 'all'
  ? expiringMemberships
  : expiringMemberships.filter(membership => membership.branch === selectedBranch)


const filteredAttendees = selectedBranch === 'all'
  ? topAttendees
  : topAttendees.filter(attendee => attendee.branch === selectedBranch)


  const filteredMetrics = selectedBranch === 'all'
  ? branchMetrics
  : branchMetrics.filter(metric => metric.branch === selectedBranch)


  const totalCurrent = filteredMetrics.reduce( (total, metric) => total + metric.current, 0  )

  const totalCapacity = filteredMetrics.reduce( (total, metric) => total + metric.capacity, 0 )

  const totalEntries = filteredMetrics.reduce( (total, metric) => total + metric.entriesToday, 0 )

  const totalRevenue = filteredMetrics.reduce( (total, metric) => total + metric.monthlyRevenue, 0 )

  const totalExpiring = filteredMetrics.reduce( (total, metric) => total + metric.expiringMemberships, 0 )

  const totalEntriesYesterday = filteredMetrics.reduce( (total, metric) => total + metric.entriesYesterday, 0 )

  const totalPreviousRevenue = filteredMetrics.reduce( (total, metric) => total + metric.previousMonthlyRevenue, 0 )

  const entriesDifference = totalEntries - totalEntriesYesterday

  const revenueDifference = totalPreviousRevenue > 0 ? Math.round
  (
      ((totalRevenue - totalPreviousRevenue) / totalPreviousRevenue) * 100
  )
  : 0


  return (
    <div className="flex flex-col gap-6">

      {/* Cabecera de la página */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          
              <h1 className="text-lg lg:text-[28px] font-bold text-black">
                Home
              </h1>

              <p className="text-xs lg:text-base text-[#787878] mt-2 first-letter:uppercase">
                {currentDate}
              </p>
        </div>

        {/* Filtro por sedes */}
        <div className="flex flex-wrap items-center gap-3">

            <div className="relative flex-1 sm:flex-none">

              <select
                aria-label="Filtrar por sede"
                value={selectedBranch}
                onChange={(event) => setSelectedBranch(event.target.value)}
                className="w-full sm:w-auto appearance-none
                          bg-white border border-[#E5E0D8]
                          rounded-lg pl-4 pr-10 py-3
                          text-sm font-medium cursor-pointer
                          outline-none transition-colors
                          hover:border-[var(--gym-primary)]
                          focus:border-[var(--gym-primary)]"
              >

                    <option value="all">Todas las sedes</option>

                    {membersByBranch.map((branch) => (
                      <option key={branch.id} value={branch.name}>
                        {branch.name}
                      </option>
                    ))}
                    
              </select>

              <ChevronDown size={18} aria-hidden="true"
                className="absolute right-3 top-1/2
                          -translate-y-1/2 pointer-events-none
                          text-[#787878]"
              />

            </div>

            <AddClientButton />

        </div>
    </div>

      {/* Tarjetas de métricas */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1.25fr_0.8fr_1fr_1fr] gap-6" aria-label="Métricas del gimnasio">

            <OccupancyCard
              current={totalCurrent}
              capacity={totalCapacity}
            />

            <MetricCard
              title="Entradas hoy"
              value={totalEntries}
              trend={entriesDifference !== 0 ? {
                value: `${entriesDifference > 0 ? '+' : ''}${entriesDifference} vs. ayer`,
                direction: entriesDifference > 0 ? 'up' : 'down'
              } : undefined}
              caption="Sin cambios vs. ayer"
            />


            <MetricCard
              title="Ingresos mensuales"
              value={`S/ ${totalRevenue}`}
              trend={totalPreviousRevenue > 0 && revenueDifference !== 0 ? {
                value: `${revenueDifference > 0 ? '+' : ''}${revenueDifference}% vs. el mes anterior`,
                direction: revenueDifference > 0 ? 'up' : 'down'
              } : undefined}
              caption={totalPreviousRevenue === 0
                ? 'Sin ingresos previos'
                : 'Sin cambios vs. el mes anterior'}
            />

            <MetricCard
              title="Membresías por vencer"
              value={totalExpiring}
              valueTone="danger"
              caption="Próximos 7 días"
              captionTone="danger"
            />

      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" aria-label="Resumen de clientes y sedes">
          <ExpiringMembershipsCard memberships={filteredMemberships} />

          <TopAttendeesCard attendees={filteredAttendees}/>

          <MembersByBranchCard branches={membersByBranch} />
      </section>

    </div>
  )
}

export default ManagementHomePage