'use client'
import { useEffect, useState } from 'react'
import ProductGrid from '@/components/product/ProductGrid'
import type { Product } from '@/types'

export default function BestsellersPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    fetch('/api/products?isBestseller=true&sort=popular&limit=24')
      .then(r => r.json())
      .then(d => setProducts(d.items ?? []))
      .finally(() => setLoading(false))
  }, [])
  return (
    <div className="min-h-screen bg-dark pt-28 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10">
        <div className="mb-12 text-center">
          <p className="text-[11px] tracking-[6px] text-gold mb-3">BESTSELLERS</p>
          <h1 className="font-serif text-5xl italic text-white">الأكثر مبيعاً</h1>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>
        <ProductGrid products={products} loading={loading} cols={4} />
      </div>
    </div>
  )
}
