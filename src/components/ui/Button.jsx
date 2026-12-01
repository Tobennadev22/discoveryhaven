import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

// Buttons are "stickers" sitting on a solid black edge that they press
// down into when clicked.
//
//   primary    yellow, the main action on the charcoal canvas
//   secondary  turquoise, a second action beside a primary one
//   outline    white outline, a quiet action on the charcoal canvas
//   ink        charcoal, the action on a yellow or turquoise band
//   ghost      text only
const variants = {
  primary: 'bg-yellow text-ink border-ink shadow-press hover:bg-yellowHover',
  secondary: 'bg-turquoise text-ink border-ink shadow-press hover:bg-turquoiseHover',
  outline: 'bg-transparent text-white border-white shadow-press hover:bg-white hover:text-ink',
  ink: 'bg-ink text-white border-ink shadow-[0_4px_0_0_rgba(16,27,34,0.35)] hover:bg-panel',
  ghost: 'bg-transparent text-white border-transparent shadow-none hover:bg-white/10 active:translate-y-0',
}

const sizes = {
  sm: 'min-h-[44px] px-4 py-2 text-sm',
  md: 'min-h-[48px] px-6 py-3 text-base',
  lg: 'min-h-[52px] px-7 py-3.5 text-[1.0625rem]',
}

export function buttonClasses(variant = 'primary', size = 'md', className) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-full border-2 font-body font-extrabold leading-tight tracking-[0.01em] cursor-pointer select-none text-center',
    'transition-[transform,box-shadow,background-color,color] duration-150 ease-out',
    'hover:-translate-y-px active:translate-y-1 active:shadow-none',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0',
    variants[variant] || variants.primary,
    sizes[size],
    className
  )
}

// `as` is accepted and dropped: some call sites pass it, but this always
// renders a <button>, and forwarding it would put an invalid attribute on it.
export function Button({ variant = 'primary', size = 'md', className, children, as: _as, ...props }) {
  return (
    <button className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </button>
  )
}

// Same look as Button, but a real link: use it for navigation so it works
// with middle-click, right-click and screen readers' link lists. Outside
// URLs (Calendly, Systeme.io) and in-page anchors render a plain <a>.
export function ButtonLink({ to, variant = 'primary', size = 'md', className, children, ...props }) {
  const classes = buttonClasses(variant, size, className)
  // Any URL with a scheme (https:, mailto:, tel:) or an in-page anchor.
  if (/^[a-z][a-z0-9+.-]*:/i.test(to) || to.includes('#')) {
    return (
      <a href={to} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  )
}
