import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger' | 'gold'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  fullWidth?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', loading, fullWidth, className, children, disabled, ...props
}, ref) => {
  const base = 'btn-luxury inline-flex items-center justify-center gap-2 font-arabic font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-gold text-dark hover:bg-transparent hover:text-gold border border-gold',
    outline: 'bg-transparent border border-gold/30 text-gold hover:border-gold hover:bg-gold/5',
    ghost: 'bg-transparent text-white/70 hover:text-gold hover:bg-white/5 border border-transparent',
    danger: 'bg-red-600 text-white hover:bg-red-700 border border-red-600',
    gold: 'bg-gold-gradient text-dark border border-gold font-semibold',
  }

  const sizes = {
    sm: 'px-4 py-2 text-xs tracking-widest',
    md: 'px-6 py-3 text-sm tracking-widest',
    lg: 'px-8 py-4 text-sm tracking-widest',
    xl: 'px-12 py-5 text-base tracking-widest',
  }

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  )
})

Button.displayName = 'Button'
export default Button
