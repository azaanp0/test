'use client'
import { useState, useEffect, useCallback } from 'react'
import { useParams, useSearchParams, useRouter } from 'next/navigation'
import ProductGrid from '@/components/product/ProductGrid'
import SectionHeader from '@/components/ui/SectionHeader'
import type { Product, Category } from '@/types'

const SORT_OPTIONS = [
  { value: 'newest', label: 'الأحدث' },
  { value: 'popular', label: 'الأكثر شعبية' },
  { value: 'price_asc', label: 'السعر: من الأقل' },
  { value: 'price_desc', label: 'السعر: من الأعلى' },
]

export default function CategoryPage() {
  const params = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const slug = params.slug as string

  const [category, setCategory] = useState<Category | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState(searchParams.get('sort') ?? 'newest')
  const [page, setPage] = useState(1)
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const LIMIT = 12

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const q = new URLSearchParams({
        category: slug, sort, page: String(page), limit: String(LIMIT),
        ...(minPrice && { minPrice }),
        ...(maxPrice && { maxPrice }),
        ...(activeFilter === 'new' && { isNew: 'true' }),
        ...(activeFilter === 'sale' && { comparePrice: 'true' }),
      })
      const [catRes, prodRes] = await Promise.all([
        fetch(`/api/categories`),
        fetch(`/api/products?${q}`),
      ])
      const cats = await catRes.json()
      const cat = cats.find((c: Category) => c.slug === slug)
      setCategory(cat ?? null)
      const data = await prodRes.json()
      setProducts(data.items ?? [])
      setTotal(data.total ?? 0)
    } finally { setLoading(false) }
  }, [slug, sort, page, minPrice, maxPrice, activeFilter])

  useEffect(() => { load() }, [load])

  const totalPages = Math.ceil(total / LIMIT)

  return (
    <div className="min-h-screen bg-dark pt-28">
      {/* Header */}
      <div className="border-b border-gold/10 py-10 px-6 md:px-12 max-w-[1440px] mx-auto">
        <SectionHeader
          label={category?.nameEn ?? 'CATEGORY'}
          title={category?.nameAr ?? slug}
          center={false}
          className="mb-0"
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b border-gold/10">
          <div className="flex items-center gap-2 flex-wrap">
            {[
              { key: null, label: 'الكل' },
              { key: 'new', label: 'الجديد' },
              { key: 'sale', label: 'التخفيضات' },
            ].map(f => (
              <button key={f.label} onClick={() => { setActiveFilter(f.key); setPage(1) }}
                className={`px-4 py-2 text-xs border tracking-widest transition-all ${activeFilter === f.key ? 'border-gold text-gold bg-gold/5' : 'border-gold/20 text-white/40 hover:border-gold/40 hover:text-white/60'}`}>
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 mr-auto">
            <div className="flex items-center gap-2 border border-gold/20 px-3">
              <input value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="من" className="w-16 bg-transparent py-2 text-xs text-white/60 outline-none placeholder-white/20" />
              <span className="text-white/20 text-xs">-</span>
              <input value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="إلى" className="w-16 bg-transparent py-2 text-xs text-white/60 outline-none placeholder-white/20" />
              <button onClick={() => { setPage(1); load() }} className="text-xs text-gold hover:text-gold/70 px-1">→</button>
            </div>
            <select value={sort} onChange={e => { setSort(e.target.value); setPage(1) }}
              className="bg-dark-50 border border-gold/20 px-3 py-2 text-xs text-white/60 outline-none">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <p className="text-xs text-white/30 mr-2">{total} منتج</p>
        </div>

        <ProductGrid products={products} loading={loading} cols={4} />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="w-10 h-10 border border-gold/20 text-gold/60 hover:border-gold hover:text-gold transition-all disabled:opacity-20 flex items-center justify-center">
              ›
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={`w-10 h-10 border text-sm transition-all ${p === page ? 'border-gold bg-gold text-dark' : 'border-gold/20 text-white/40 hover:border-gold/50 hover:text-white/70'}`}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="w-10 h-10 border border-gold/20 text-gold/60 hover:border-gold hover:text-gold transition-all disabled:opacity-20 flex items-center justify-center">
              ‹
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
