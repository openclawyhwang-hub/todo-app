import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'
    
    const variants = {
      primary: 'bg-primary text-white hover:bg-primary-container bg-gradient-to-br from-primaryContainer to-primary',
      secondary: 'bg-secondary-container text-secondary hover:bg-secondary/10',
      ghost: 'bg-transparent text-onSurface hover:bg-surface-container-high',
      danger: 'bg-error text-white hover:bg-error/90',
    }
    
    const sizes = {
      sm: 'text-label-md px-3 py-1.5 rounded-md',
      md: 'text-title-md px-4 py-2 rounded-md',
      lg: 'text-headline-md px-6 py-3 rounded-lg',
    }
    
    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
