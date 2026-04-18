import { HTMLAttributes, forwardRef } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'editorial' | 'glass'
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = '', variant = 'default', children, ...props }, ref) => {
    const variants = {
      default: 'bg-surface-lowest rounded-lg p-4',
      editorial: 'bg-surface-lowest rounded-lg p-6 hover:shadow-ambient transition-shadow',
      glass: 'bg-surface-lowest/85 backdrop-blur-glass border border-outline/15 rounded-lg p-6',
    }
    
    return (
      <div
        ref={ref}
        className={variants[variant] + ' ' + className}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'
