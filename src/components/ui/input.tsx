import * as React from 'react'
import { cn } from '@/lib/utils'

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          'bg-surface-container text-on-surface w-full rounded-md px-4 py-3 text-sm transition-all outline-none',
          'placeholder:text-on-surface-variant',
          'border-border-subtle focus:border-primary focus:ring-primary border focus:ring-1',
          error && 'border-error focus:border-error focus:ring-error',
          className
        )}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input, type InputProps }
