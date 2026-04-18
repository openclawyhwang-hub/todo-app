import { ButtonHTMLAttributes, forwardRef } from 'react'
import { Category, CATEGORY_CONFIG } from '../../types/task'

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Category | 'default'
  active?: boolean
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  ({ className = '', variant = 'default', active = false, children, ...props }, ref) => {
    const getCategoryStyles = () => {
      if (variant === 'default') {
        return active
          ? 'bg-primary text-white'
          : 'bg-surface-container-high text-onSurface hover:bg-surface-container-highest'
      }
      
      return active
        ? 'text-white'
        : 'text-onSurface'
    }
    
    const customBg = variant !== 'default' && !active
      ? { backgroundColor: CATEGORY_CONFIG[variant as Category].bgColor }
      : {}
    
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center px-3 py-1.5
          text-label-md font-medium
          rounded-md
          transition-all duration-200
          ${getCategoryStyles()}
          ${className}
        `}
        style={customBg}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Chip.displayName = 'Chip'
