import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-label-md text-onSurfaceVariant mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-md
            bg-surface-container-highest
            text-onSurface
            placeholder:text-onSurfaceVariant/50
            focus:outline-none focus:ring-2 focus:ring-primary
            transition-all duration-200
            ${error ? 'ring-2 ring-error' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-label-md text-error mt-1">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
