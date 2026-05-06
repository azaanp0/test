import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  label?: string
  title: string
  titleAr?: string
  description?: string
  center?: boolean
  className?: string
}

export default function SectionHeader({ label, title, titleAr, description, center = true, className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-12 md:mb-16', center && 'text-center', className)}>
      {label && (
        <span className="block text-[11px] tracking-[6px] text-gold uppercase mb-4 font-medium">{label}</span>
      )}
      <h2 className="font-serif text-3xl md:text-5xl font-light italic text-white leading-tight mb-2">{title}</h2>
      {titleAr && <p className="text-lg md:text-2xl font-light text-white/80 mb-4 tracking-wider">{titleAr}</p>}
      <div className={cn('w-14 h-px bg-gold my-4', center && 'mx-auto')} />
      {description && (
        <p className="text-sm md:text-base text-white/50 max-w-lg leading-relaxed font-light mt-4 mx-auto">{description}</p>
      )}
    </div>
  )
}
