import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'gold' | 'sale' | 'new' | 'sold' | 'success' | 'error' | 'info'
  className?: string
}

export default function Badge({ children, variant = 'gold', className }: BadgeProps) {
  const variants = {
    gold: 'bg-gold/10 text-gold border-gold/30',
    sale: 'bg-red-500/10 text-red-400 border-red-500/30',
    new: 'bg-gold text-dark',
    sold: 'bg-white/5 text-white/40 border-white/10',
    success: 'bg-green-500/10 text-green-400 border-green-500/30',
    error: 'bg-red-500/10 text-red-400 border-red-500/30',
    info: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  }
  return (
    <span className={cn('inline-block px-2.5 py-0.5 text-[10px] tracking-widest font-medium border', variants[variant], className)}>
      {children}
    </span>
  )
}
