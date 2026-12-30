import { TrendingUp, TrendingDown } from 'lucide-react'
import Card from './Card'

{/*Clase con colores*/}
const toneClasses = {
  default: 'text-[#787878]',
  success: 'text-[#43834A]',
  danger: 'text-[#D92D20]'
}

type MetricTrend = {
  value: string
  direction: 'up' | 'down'
}

type MetricCardProps = {
  title: string
  value: string | number
  valueTone?: 'default' | 'danger'
  trend?: MetricTrend
  caption?: string
  captionTone?: 'default' | 'success' | 'danger'
}

const MetricCard = ({
  title,
  value,
  valueTone = 'default',
  trend,
  caption,
  captionTone = 'default'
}: MetricCardProps) => {

const valueColorClass =
    valueTone === 'danger'
    ? toneClasses.danger
    : 'text-[#0C0C0A]'

  const captionColorClass = toneClasses[captionTone]

  const trendColorClass =
    trend?.direction === 'down'
      ? toneClasses.danger
      : toneClasses.success


  return (
    <Card>
      <h2
        className="text-sm lg:text-lg font-bold text-[#4B473F]"
      >
        {title}
      </h2>

      <p
        className={`mt-6 text-[30px] md:text-[34px] font-bold leading-none ${valueColorClass}`}
      >
        {value}
      </p>

      {trend && (
        <div className={`mt-5 flex items-center gap-1.5 text-[14px] ${trendColorClass}`}>
          {trend.direction === 'up' ? (
            <TrendingUp size={16} aria-hidden="true" />
          ) : (
            <TrendingDown size={16} aria-hidden="true" />
          )}

          <span>{trend.value}</span>
        </div>
      )}

      {!trend && caption && (
        <p className={`mt-5 text-[14px] ${captionColorClass}`}>
          {caption}
        </p>
      )}
    </Card>
  )
}

export default MetricCard