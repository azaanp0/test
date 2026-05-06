'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types'

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const LIMIT = 15

  const load = async () => {
    setLoading(true)
    try {
      const q = new URLSearchParams({ page: String(page), limit: String(LIMIT), ...(search && { search }) })
      const res = await fetch(`/api/products?${q}`)
      const data = await res.json()
      setProducts(data.items ?? [])
      setTotal(data.total ?? 0)
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [page, search])

  const handleDelete = async (slug: string) => {
    if (!confirm('هل أنتِ متأكدة من حذف هذا المنتج؟')) return
    await fetch(`/api/products/${slug}`, { method: 'DELETE' })
    load()
  }

  const toggleActive = async (slug: string, isActive: boolean) => {
    await fetch(`/api/products/${slug}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !isActive }),
    })
    load()
  }

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">MANAGEMENT</p>
          <h1 className="text-2xl font-medium text-white/80">المنتجات</h1>
        </div>
        <Link href="/admin/products/new" className="px-5 py-2.5 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">
          + منتج جديد
        </Link>
      </div>

      {/* Search */}
      <div className="flex gap-3 mb-6">
        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
          placeholder="بحث في المنتجات..."
          className="flex-1 input-luxury max-w-sm" />
        <div className="text-xs text-white/30 flex items-center">{total} منتج</div>
      </div>

      {/* Table */}
      <div className="border border-gold/15 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold/10 bg-dark-100">
                {['المنتج', 'الفئة', 'السعر', 'المخزون', 'الحالة', 'الإجراءات'].map(h => (
                  <th key={h} className="text-right px-4 py-3 text-[10px] tracking-widest text-white/30 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-gold/5">
                    {[1,2,3,4,5,6].map(j => <td key={j} className="px-4 py-4"><div className="skeleton h-4 w-full" /></td>)}
                  </tr>
                ))
              ) : products.map(p => {
                const img = p.images?.find(i => i.isPrimary) ?? p.images?.[0]
                return (
                  <tr key={p.id} className="border-b border-gold/5 hover:bg-white/2 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-12 bg-dark-100 shrink-0 relative overflow-hidden">
                          {img ? <Image src={img.url} alt={p.nameAr} fill className="object-cover" /> : <div className="w-full h-full flex items-center justify-center text-white/10 text-xs">✦</div>}
                        </div>
                        <div>
                          <p className="text-sm text-white/80 font-medium">{p.nameAr}</p>
                          <p className="text-[10px] text-white/30">{p.sku ?? p.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-white/40">{p.category?.nameAr}</td>
                    <td className="px-4 py-3 text-sm text-gold font-medium">{formatPrice(p.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${p.stock === 0 ? 'text-red-400' : p.stock <= 5 ? 'text-orange-400' : 'text-green-400'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleActive(p.slug, p.isActive)}
                        className={`text-[10px] tracking-widest border px-2 py-0.5 transition-all ${p.isActive ? 'border-green-500/30 text-green-400 bg-green-500/5 hover:bg-green-500/10' : 'border-red-500/30 text-red-400 bg-red-500/5 hover:bg-red-500/10'}`}>
                        {p.isActive ? 'نشط' : 'مخفي'}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/products/${p.slug}/edit`} className="text-[10px] text-gold/70 hover:text-gold transition-colors border border-gold/20 px-2 py-1 hover:border-gold/50">
                          تعديل
                        </Link>
                        <Link href={`/products/${p.slug}`} target="_blank" className="text-[10px] text-white/30 hover:text-white/60 transition-colors border border-white/10 px-2 py-1">
                          عرض
                        </Link>
                        <button onClick={() => handleDelete(p.slug)} className="text-[10px] text-red-400/60 hover:text-red-400 transition-colors border border-red-500/10 px-2 py-1 hover:border-red-500/30">
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {Math.ceil(total / LIMIT) > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: Math.ceil(total / LIMIT) }, (_, i) => i + 1).slice(0, 8).map(p => (
            <button key={p} onClick={() => setPage(p)}
              className={`w-8 h-8 text-xs border transition-all ${p === page ? 'border-gold bg-gold text-dark' : 'border-gold/20 text-white/40 hover:border-gold/50'}`}>
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
