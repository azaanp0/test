'use client'
import { useEffect, useState } from 'react'
import ProductGrid from '@/components/product/ProductGrid'
import SectionHeader from '@/components/ui/SectionHeader'
import type { Product } from '@/types'

export default function SalePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products?limit=24&sort=newest')
      .then(r => r.json())
      .then(d => setProducts((d.items ?? []).filter((p: Product) => p.comparePrice && p.comparePrice > p.price)))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-dark pt-28 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10">
        <div className="text-center py-12 mb-8 border-b border-gold/10 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.05),transparent_60%)]">
          <p className="text-[11px] tracking-[8px] text-gold mb-3">LIMITED TIME</p>
          <h1 className="font-serif text-5xl md:text-7xl italic text-white mb-3">Sale</h1>
          <p className="text-gold/70 text-lg tracking-wider">خصومات تصل إلى ٤٠٪</p>
        </div>
        <ProductGrid products={products} loading={loading} cols={4} />
      </div>
    </div>
  )
}
