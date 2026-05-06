'use client'
import { useEffect, useState } from 'react'
import { formatDate } from '@/lib/utils'
import type { User } from '@/types'

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const load = async () => {
    setLoading(true)
    const q = new URLSearchParams({ page: String(page), limit: '20', ...(search && { search }) })
    const res = await fetch(`/api/admin/customers?${q}`)
    const data = await res.json()
    setCustomers(data.items ?? [])
    setTotal(data.total ?? 0)
    setLoading(false)
  }

  useEffect(() => { load() }, [page, search])

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">MANAGEMENT</p>
        <h1 className="text-2xl font-medium text-white/80">العملاء</h1>
      </div>

      <div className="flex gap-3 mb-6">
        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
          placeholder="بحث بالاسم أو البريد..." className="input-luxury max-w-sm" />
        <div className="text-xs text-white/30 flex items-center">{total} عميل</div>
      </div>

      <div className="border border-gold/15 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gold/10 bg-dark-100">
              {['العميل', 'البريد الإلكتروني', 'تاريخ التسجيل', 'الطلبات', 'الحالة'].map(h => (
                <th key={h} className="text-right px-4 py-3 text-[10px] tracking-widest text-white/30 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-gold/5">{[1,2,3,4,5].map(j => <td key={j} className="px-4 py-4"><div className="skeleton h-4" /></td>)}</tr>
            )) : customers.map(c => (
              <tr key={c.id} className="border-b border-gold/5 hover:bg-white/2 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gold/10 border border-gold/20 flex items-center justify-center text-xs text-gold">{c.name?.charAt(0) ?? '؟'}</div>
                    <span className="text-sm text-white/70">{c.name ?? 'بدون اسم'}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-white/40">{c.email}</td>
                <td className="px-4 py-3 text-xs text-white/30">{formatDate(c.createdAt)}</td>
                <td className="px-4 py-3 text-sm text-gold font-medium">{c._count?.orders ?? 0}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] border px-2 py-0.5 ${c.isActive ? 'border-green-500/30 text-green-400' : 'border-red-500/30 text-red-400'}`}>
                    {c.isActive ? 'نشط' : 'موقوف'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
