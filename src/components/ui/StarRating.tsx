import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  showCount?: boolean
  count?: number
  className?: string
  interactive?: boolean
  onChange?: (rating: number) => void
}

export default function StarRating({
  rating, max = 5, size = 'sm', showCount, count, className, interactive, onChange,
}: StarRatingProps) {
  const sizes = { sm: 'w-3.5 h-3.5', md: 'w-4 h-4', lg: 'w-5 h-5' }

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, i) => {
          const filled = i + 1 <= Math.floor(rating)
          const half = !filled && i + 0.5 <= rating
          return (
            <button
              key={i}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && onChange?.(i + 1)}
              className={cn('transition-colors', interactive && 'cursor-pointer hover:scale-110')}
            >
              <svg
                className={cn(sizes[size], filled || half ? 'text-gold' : 'text-white/20')}
                viewBox="0 0 24 24"
                fill={filled ? 'currentColor' : half ? 'url(#half)' : 'none'}
                stroke="currentColor"
                strokeWidth={filled || half ? 0 : 1.5}
              >
                {half && (
                  <defs>
                    <linearGradient id="half" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="50%" stopColor="currentColor" />
                      <stop offset="50%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                )}
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
              </svg>
            </button>
          )
        })}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-white/40 mr-1">({count})</span>
      )}
    </div>
  )
}
