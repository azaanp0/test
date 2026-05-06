import { cn } from '@/lib/utils'
import { type TextareaHTMLAttributes, forwardRef } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className, ...props }, ref) => (
    <div className="w-full">
      {label && <label className="block text-xs tracking-widest text-gold/80 mb-2 font-medium">{label}</label>}
      <textarea
        ref={ref}
        className={cn(
          'input-luxury w-full resize-none',
          error && 'border-red-500/60 focus:border-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-xs text-white/40">{hint}</p>}
    </div>
  )
)

Textarea.displayName = 'Textarea'
export default Textarea
