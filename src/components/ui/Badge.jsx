import { cn } from '../../lib/utils'

export function Badge({ children, className, color = 'yellow' }) {
  const colors = {
    yellow: 'bg-yellow text-ink',
    turquoise: 'bg-turquoise text-ink',
    ink: 'bg-ink text-white',
    muted: 'bg-white/10 text-white',
  }
  return (
    <span className={cn('inline-block px-3.5 py-1 rounded-full text-sm font-extrabold font-body', colors[color] || colors.yellow, className)}>
      {children}
    </span>
  )
}
