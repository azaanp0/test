'use client'
import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductGrid from '@/components/product/ProductGrid'
import type { Product } from '@/types'

function SearchContent() {
  const searchParams = useSearchParams()
  const q = searchParams.get('q') ?? ''
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!q) return
    setLoading(true)
    fetch(`/api/products?search=${encodeURIComponent(q)}&limit=24`)
      .then(r => r.json())
      .then(d => { setProducts(d.items ?? []); setTotal(d.total ?? 0) })
      .finally(() => setLoading(false))
  }, [q])

  return (
    <div className="min-h-screen bg-dark pt-28 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8">
        <div className="mb-10 border-b border-gold/10 pb-6">
          <p className="text-[11px] tracking-[5px] text-gold mb-2">نتائج البحث</p>
          <h1 className="text-2xl font-medium text-white/80">
            {q ? <>&ldquo;{q}&rdquo;</> : 'كل المنتجات'}
          </h1>
          {!loading && <p className="text-xs text-white/30 mt-2">{total} نتيجة</p>}
        </div>
        {!q ? (
          <p className="text-white/30 text-center py-16">أدخلي كلمة للبحث</p>
        ) : (
          <ProductGrid products={products} loading={loading} cols={4} skeletonCount={8} />
        )}
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dark pt-28" />}>
      <SearchContent />
    </Suspense>
  )
}
