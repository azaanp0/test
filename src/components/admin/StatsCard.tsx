import { cn } from '@/lib/utils'

interface StatsCardProps {
  label: string
  value: string | number
  growth?: number
  icon?: string
  className?: string
}

export default function StatsCard({ label, value, growth, icon, className }: StatsCardProps) {
  return (
    <div className={cn('border border-gold/15 p-5 bg-dark-50 hover:border-gold/30 transition-all', className)}>
      <div className="flex items-start justify-between mb-3">
        {icon && <span className="text-xl text-gold/30">{icon}</span>}
        {typeof growth === 'number' && growth !== 0 && (
          <span className={cn(
            'text-[10px] tracking-wide px-2 py-0.5 border mr-auto',
            growth > 0
              ? 'text-green-400 border-green-500/30 bg-green-500/5'
              : 'text-red-400 border-red-500/30 bg-red-500/5'
          )}>
            {growth > 0 ? '+' : ''}{growth}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      <p className="text-xs text-white/30">{label}</p>
    </div>
  )
}
