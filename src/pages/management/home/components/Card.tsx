import type { ReactNode } from 'react'

type CardProps = {
  children: ReactNode
}

const Card = ({ children }: CardProps) => {
  return (
    <article className="bg-white border border-[#E5E0D8]
                        rounded-xl p-4 lg:p-5 shadow-sm
                        [&_h2]:uppercase
                        transition-all duration-300 ease-out
                        hover:-translate-y-1
                        hover:shadow-md
                        hover:border-[var(--gym-primary)]
                        motion-reduce:transition-none
                        motion-reduce:hover:translate-y-0">
      {children}
    </article>
  )
}

export default Card