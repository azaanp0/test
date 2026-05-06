'use client'
import { useState } from 'react'
import ProductCard from './ProductCard'
import ProductQuickView from './ProductQuickView'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'
import type { Product } from '@/types'

interface ProductGridProps {
  products: Product[]
  loading?: boolean
  skeletonCount?: number
  cols?: 2 | 3 | 4
}

export default function ProductGrid({ products, loading, skeletonCount = 8, cols = 4 }: ProductGridProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  const colClass = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 md:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  }[cols]

  if (loading) {
    return (
      <div className={`grid ${colClass} gap-px`}>
        {Array.from({ length: skeletonCount }).map((_, i) => <ProductCardSkeleton key={i} />)}
      </div>
    )
  }

  if (!loading && products.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-4xl mb-4 text-white/10">✦</div>
        <p className="text-white/40 text-lg mb-2">لا توجد منتجات</p>
        <p className="text-white/20 text-sm">جربي تغيير الفلتر أو البحث بكلمة أخرى</p>
      </div>
    )
  }

  return (
    <>
      <div className={`grid ${colClass} gap-px`}>
        {products.map(p => (
          <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
        ))}
      </div>
      {quickViewProduct && (
        <ProductQuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  )
}
