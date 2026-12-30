import Card from './Card'

export type BranchMembers = {
  id: number
  name: string
  members: number
}

type MembersByBranchCardProps = {
  branches: BranchMembers[]
}

const MembersByBranchCard = ({branches}: MembersByBranchCardProps) => {

  const maxMembers = Math.max(0,...branches.map(branch => branch.members))

  return (
    <Card>

      <h2 className="text-sm lg:text-lg font-bold text-[#4B473F] mb-5">
        Miembros por sede
      </h2>

      <ul className="flex flex-col gap-4">

        {branches.map((branch) => {

          const percentage = maxMembers > 0
            ? (branch.members / maxMembers) * 100
            : 0

          return (
            <li key={branch.id} className="flex flex-col gap-2">

              {/* Información de la sede */}
              <div className="flex items-center justify-between gap-2">

                    <span className="text-sm lg:text-base text-[#4B473F]">
                    {branch.name}
                    </span>

                    <span className="text-sm lg:text-base font-medium">
                    {branch.members}
                    </span>

              </div>

              {/* Barra horizontal */}
              <div aria-hidden="true" className="h-2.5 bg-[#EAEAEA] rounded-full overflow-hidden">

                    <div className="h-full rounded-full bg-[var(--gym-primary)]" style={{ width: `${percentage}%` }} />

              </div>

            </li>
          )
        })}

        {branches.length === 0 && (
          <li className="text-sm text-[#787878]">
            No hay sedes registradas.
          </li>
        )}

      </ul>

    </Card>
  )
}

export default MembersByBranchCard