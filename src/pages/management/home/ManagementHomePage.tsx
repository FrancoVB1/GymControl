import MetricCard from './components/MetricCard'
import OccupancyCard from './components/OccupancyCard'
import ExpiringMembershipsCard from './components/ExpiringMembershipsCard'
import MembersByBranchCard from './components/MembersByBranchCard'

import { expiringMemberships, membersByBranch } from './data/homeData'

const ManagementHomePage = () => {
  return (
    <div className="flex flex-col gap-6">

      {/* Cabecera de la página */}
      <div>
        <h1 className="text-lg lg:text-[28px] font-bold text-black">
          Home
        </h1>

        <p className="text-xs lg:text-base text-[#787878] mt-2">
          Lo más importante de hoy en un vistazo.
        </p>
      </div>

      {/* Tarjetas de métricas */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1.25fr_0.8fr_1fr_1fr] gap-6" aria-label="Métricas del gimnasio">

            <OccupancyCard
              current={32}
              capacity={60}
            />

            <MetricCard
              title="Entradas hoy"
              value={86}
              trend={{
                value: '+5 vs. ayer',
                direction: 'up'
              }}
            />

            <MetricCard
              title="Ingresos mensuales"
              value="S/ 2800"
              trend={{
                value: '+8% vs. el mes anterior',
                direction: 'up'
              }}
            />

            <MetricCard
              title="Membresías por vencer"
              value={9}
              valueTone="danger"
              caption="Próximos 7 días"
              captionTone="danger"
            />

      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ExpiringMembershipsCard memberships={expiringMemberships} />

          <MembersByBranchCard branches={membersByBranch} />
      </section>

    </div>
  )
}

export default ManagementHomePage