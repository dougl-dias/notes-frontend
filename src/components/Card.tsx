import type { ReactNode, HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

const Card = ({ children, className, ...props }: CardProps) => {
  const base = 'bg-[#172033] border border-white/10 rounded-lg shadow-md p-4'

  return (
    <div className={[base, className].join(' ')} {...props}>
      {children}
    </div>
  )
}

export default Card
