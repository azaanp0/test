'use client'
import { useState, useEffect, useCallback } from 'react'
import ProductGrid from '@/components/product/ProductGrid'
import ProductFilters from '@/components/product/ProductFilters'
import type { Product } from '@/types'

export default function AllProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState({ sort: 'newest', brands: [] as string[], minPrice: undefined as number | undefined, maxPrice: undefined as number | undefined })
  const LIMIT = 16

  const load = useCallback(async () => {
    setLoading(true)
    const q = new URLSearchParams({
      page: String(page),
      limit: String(LIMIT),
      sort: filters.sort,
      ...(filters.minPrice && { minPrice: String(filters.minPrice) }),
      ...(filters.maxPrice && { maxPrice: String(filters.maxPrice) }),
    })
    const res = await fetch(`/api/products?${q}`)
    const data = await res.json()
    setProducts(data.items ?? [])
    setTotal(data.total ?? 0)
    setLoading(false)
  }, [page, filters])

  useEffect(() => { load() }, [load])

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10">
        <div className="mb-8 border-b border-gold/10 pb-6">
          <p className="text-[11px] tracking-[6px] text-gold mb-2">ALL PRODUCTS</p>
          <h1 className="text-2xl font-medium text-white/80">جميع المنتجات</h1>
          {!loading && <p className="text-xs text-white/30 mt-1">{total} منتج</p>}
        </div>

        <div className="flex gap-8">
          {/* Filters sidebar */}
          <div className="hidden lg:block">
            <ProductFilters
              onChange={f => { setFilters(prev => ({ ...prev, ...f })); setPage(1) }}
            />
          </div>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            <ProductGrid products={products} loading={loading} cols={4} />

            {/* Pagination */}
            {Math.ceil(total / LIMIT) > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="w-10 h-10 border border-gold/20 text-gold/50 hover:border-gold hover:text-gold transition-all disabled:opacity-20">
                  ›
                </button>
                {Array.from({ length: Math.ceil(total / LIMIT) }, (_, i) => i + 1).slice(0, 8).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className={`w-10 h-10 border text-xs transition-all ${p === page ? 'border-gold bg-gold text-dark' : 'border-gold/20 text-white/40 hover:border-gold/50'}`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(Math.ceil(total / LIMIT), p + 1))} disabled={page >= Math.ceil(total / LIMIT)}
                  className="w-10 h-10 border border-gold/20 text-gold/50 hover:border-gold hover:text-gold transition-all disabled:opacity-20">
                  ‹
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
