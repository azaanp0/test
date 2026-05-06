import Link from 'next/link'
import Image from 'next/image'
import type { Category } from '@/types'

interface CategoryGridProps {
  categories: Category[]
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  if (!categories.length) return null

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-px">
      {categories.map((cat, i) => (
        <Link
          key={cat.id}
          href={`/categories/${cat.slug}`}
          className={`group relative overflow-hidden bg-dark-100 ${i === 0 ? 'md:row-span-2' : ''}`}
          style={{ aspectRatio: i === 0 ? 'auto' : '1' }}
        >
          {i === 0 && <div className="pb-[200%] md:pb-0 md:h-full" />}
          <div className={`${i === 0 ? 'absolute inset-0' : 'aspect-square relative'}`}>
            {cat.image ? (
              <Image
                src={cat.image}
                alt={cat.nameAr}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-dark-50">
                <span className="text-6xl opacity-10">{cat.icon}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-[10px] tracking-[4px] text-gold/70 mb-1 uppercase">{cat.nameEn}</p>
              <h3 className="text-xl font-medium text-white mb-1">{cat.nameAr}</h3>
              {cat._count && (
                <p className="text-xs text-white/40">{cat._count.products} منتج</p>
              )}
              <div className="mt-3 text-xs tracking-widest text-gold border-b border-gold/50 pb-1 inline-block transition-all duration-300 group-hover:tracking-[6px]">
                تسوقي الآن
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
