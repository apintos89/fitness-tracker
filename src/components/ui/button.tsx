import * as React from 'react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(222,142,255,0.3)] hover:brightness-110',
  secondary:
    'bg-secondary text-secondary-foreground shadow-[0_0_20px_rgba(0,210,255,0.2)] hover:brightness-110',
  ghost:
    'bg-transparent text-on-surface-variant border border-border hover:bg-surface-variant hover:text-on-surface',
  destructive:
    'bg-error/10 text-error border border-error/20 hover:bg-error hover:text-white',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[10px]',
  md: 'px-6 py-3 text-xs',
  lg: 'px-10 py-4 text-sm',
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'font-label inline-flex items-center justify-center gap-2 rounded-md font-black tracking-widest uppercase transition-all active:scale-95 disabled:pointer-events-none disabled:opacity-50',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, type ButtonProps }
