import * as React from 'react'
import { cn } from '@/lib/utils'

type BadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'destructive'

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'border border-border text-on-surface-variant',
  primary: 'bg-primary/10 border border-primary/30 text-primary',
  secondary: 'bg-secondary/10 border border-secondary/20 text-secondary',
  success: 'bg-success/10 border border-success/20 text-success',
  warning: 'bg-warning/10 border border-warning/20 text-warning',
  destructive: 'bg-error/10 border border-error/20 text-error',
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'font-label inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase',
        variantClasses[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge, type BadgeProps }
