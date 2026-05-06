'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import toast from 'react-hot-toast'

interface InventoryItem {
  id: string
  nameAr: string
  sku?: string | null
  stock: number
  lowStockAlert: number
  images: Array<{ url: string }>
  category?: { nameAr: string } | null
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('low')
  const [editing, setEditing] = useState<Record<string, number>>({})
  const [saving, setSaving] = useState<string | null>(null)

  const load = async () => {
    setLoading(true)
    const res = await fetch(`/api/admin/inventory?filter=${filter}`)
    if (res.ok) setItems(await res.json())
    setLoading(false)
  }

  useEffect(() => { load() }, [filter])

  const handleUpdate = async (id: string) => {
    const newStock = editing[id]
    if (newStock === undefined) return
    setSaving(id)
    try {
      const res = await fetch('/api/admin/inventory', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id, stock: newStock }),
      })
      if (res.ok) {
        toast.success('تم تحديث المخزون')
        setEditing(e => { const n = { ...e }; delete n[id]; return n })
        load()
      }
    } finally { setSaving(null) }
  }

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">INVENTORY</p>
        <h1 className="text-2xl font-medium text-white/80">إدارة المخزون</h1>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-3 mb-6">
        {[
          { key: 'low', label: 'مخزون منخفض', color: 'text-orange-400' },
          { key: 'out', label: 'نفذ المخزون', color: 'text-red-400' },
          { key: 'all', label: 'كل المنتجات', color: 'text-white/50' },
        ].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`px-4 py-2 text-xs border tracking-widest transition-all ${filter === f.key ? 'border-gold bg-gold/10 text-gold' : 'border-gold/15 text-white/30 hover:border-gold/40'}`}>
            {f.label}
          </button>
        ))}
        <span className="text-xs text-white/20 flex items-center mr-auto">{items.length} منتج</span>
      </div>

      <div className="border border-gold/15 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gold/10 bg-dark-100">
              {['المنتج', 'الفئة', 'SKU', 'المخزون الحالي', 'التنبيه', 'تحديث'].map(h => (
                <th key={h} className="text-right px-4 py-3 text-[10px] tracking-widest text-white/30 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-gold/5">
                {[1,2,3,4,5,6].map(j => <td key={j} className="px-4 py-4"><div className="skeleton h-4" /></td>)}
              </tr>
            )) : items.map(item => (
              <tr key={item.id} className="border-b border-gold/5 hover:bg-white/2 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-12 bg-dark-100 relative shrink-0 overflow-hidden">
                      {item.images?.[0] ? (
                        <Image src={item.images[0].url} alt={item.nameAr} fill className="object-cover" />
                      ) : <div className="w-full h-full flex items-center justify-center text-white/10 text-xs">✦</div>}
                    </div>
                    <p className="text-sm text-white/80">{item.nameAr}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-white/40">{item.category?.nameAr ?? '—'}</td>
                <td className="px-4 py-3 text-xs font-mono text-white/30">{item.sku ?? '—'}</td>
                <td className="px-4 py-3">
                  <span className={`text-sm font-bold ${item.stock === 0 ? 'text-red-400' : item.stock <= item.lowStockAlert ? 'text-orange-400' : 'text-green-400'}`}>
                    {item.stock}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-white/30">{item.lowStockAlert}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      value={editing[item.id] ?? item.stock}
                      onChange={e => setEditing(ed => ({ ...ed, [item.id]: parseInt(e.target.value) || 0 }))}
                      className="input-luxury w-20 py-1.5 text-xs text-center"
                    />
                    <button
                      onClick={() => handleUpdate(item.id)}
                      disabled={saving === item.id || editing[item.id] === undefined || editing[item.id] === item.stock}
                      className="text-[10px] text-gold border border-gold/30 px-2 py-1.5 hover:bg-gold hover:text-dark transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      {saving === item.id ? '...' : 'حفظ'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && items.length === 0 && (
              <tr><td colSpan={6} className="text-center py-12 text-white/20 text-sm">لا توجد منتجات في هذه الفئة</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
