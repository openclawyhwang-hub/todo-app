import { forwardRef, InputHTMLAttributes } from 'react'
import { Check } from 'lucide-react'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ checked, onCheckedChange, className = '', ...props }, ref) => {
    return (
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          ref={ref}
          className="sr-only peer"
          checked={checked}
          onChange={(e) => onCheckedChange(e.target.checked)}
          {...props}
        />
        <div className={`
          w-6 h-6 rounded-full border-2
          transition-all duration-200
          flex items-center justify-center
          ${checked 
            ? 'bg-secondary border-secondary' 
            : 'border-outline/50 hover:border-primary'
          }
        `}>
          {checked && (
            <Check className="w-4 h-4 text-white" />
          )}
        </div>
      </label>
    )
  }
)

Checkbox.displayName = 'Checkbox'
