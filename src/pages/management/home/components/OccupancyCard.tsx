import Card from './Card'

type OccupancyCardProps = {
  current: number
  capacity: number
}

const OccupancyCard = ({current, capacity}: OccupancyCardProps) => {

  const percentage = capacity > 0
    ? Math.round((current / capacity) * 100)
    : 0

  const progress = Math.min(100, Math.max(0, percentage))

  return (
    <Card>
      <div className="flex flex-col justify-between gap-3 min-h-[106px] lg:min-h-[134px]">

          {/* Cabecera */}
          <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm lg:text-lg font-bold text-[#4B473F]">
                Aforo en vivo
              </h2>

              <span className="bg-[#DDFFD9] text-[#38733B]
                              text-xs font-medium px-2 py-1
                              rounded-full whitespace-nowrap">
                En vivo
              </span>
          </div>

          {/* Contenido */}
          <div className="flex items-center gap-3">

            {/* Gráfico circular */}
            <div className="relative size-[80px] lg:size-[90px] shrink-0">

                <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
                  {/* Círculo de fondo */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#F1EBDF"
                    strokeWidth="9"
                  />

                  {/* Círculo de progreso */}
                  {progress > 0 && (
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="var(--gym-primary)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      pathLength="100"
                      strokeDasharray={`${progress} 100`}
                      transform="rotate(-90 50 50)"
                    />
                  )}

                </svg>

                {/* Porcentaje central */}
                <span className="absolute inset-0 flex items-center justify-center text-lg font-bold">
                  {percentage}%
                </span>

            </div>


            {/* Cantidad de personas */}
            <div>
                <p className="text-lg lg:text-2xl font-bold text-black">
                  {current} / {capacity}
                </p>

                <p className="text-xs lg:text-sm text-[#787878]">
                  Personas en el gimnasio
                </p>
            </div>

          </div>

      </div>
    </Card>
  )
}

export default OccupancyCard