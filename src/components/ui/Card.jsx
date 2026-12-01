import { cn } from '../../lib/utils'

// A raised surface on the charcoal canvas.
export function Card({ children, className, ...props }) {
  return (
    <div className={cn('bg-panel rounded-3xl border border-white/10 overflow-hidden', className)} {...props}>
      {children}
    </div>
  )
}
