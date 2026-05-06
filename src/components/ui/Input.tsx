import { cn } from '@/lib/utils'
import { type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, hint, className, ...props }, ref) => (
  <div className="w-full">
    {label && (
      <label className="block text-xs tracking-widest text-gold/80 mb-2 font-medium">{label}</label>
    )}
    <input
      ref={ref}
      className={cn('input-luxury', error && 'border-red-500/60 focus:border-red-500', className)}
      {...props}
    />
    {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    {hint && !error && <p className="mt-1.5 text-xs text-white/40">{hint}</p>}
  </div>
))

Input.displayName = 'Input'
export default Input
