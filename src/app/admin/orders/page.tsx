'use client'
import { useEffect, useState } from 'react'
import { formatPrice, formatDate, getOrderStatusLabel, getOrderStatusColor } from '@/lib/utils'
import type { Order, OrderStatus } from '@/types'

const STATUSES: { value: string; label: string }[] = [
  { value: '', label: 'كل الطلبات' },
  { value: 'PENDING', label: 'قيد الانتظار' },
  { value: 'CONFIRMED', label: 'تم التأكيد' },
  { value: 'PROCESSING', label: 'قيد التحضير' },
  { value: 'SHIPPED', label: 'تم الشحن' },
  { value: 'DELIVERED', label: 'تم التسليم' },
  { value: 'CANCELLED', label: 'ملغي' },
]

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [newStatus, setNewStatus] = useState('')
  const [trackingNum, setTrackingNum] = useState('')
  const [statusNote, setStatusNote] = useState('')
  const [updating, setUpdating] = useState(false)
  const LIMIT = 15

  const load = async () => {
    setLoading(true)
    try {
      const q = new URLSearchParams({ page: String(page), limit: String(LIMIT), ...(statusFilter && { status: statusFilter }), ...(search && { search }) })
      const res = await fetch(`/api/admin/orders?${q}`)
      const data = await res.json()
      setOrders(data.items ?? [])
      setTotal(data.total ?? 0)
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [page, statusFilter, search])

  const handleUpdateStatus = async () => {
    if (!selectedOrder || !newStatus) return
    setUpdating(true)
    try {
      await fetch(`/api/admin/orders/${selectedOrder.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, note: statusNote, trackingNumber: trackingNum }),
      })
      setSelectedOrder(null); setNewStatus(''); setStatusNote(''); setTrackingNum('')
      load()
    } finally { setUpdating(false) }
  }

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">MANAGEMENT</p>
        <h1 className="text-2xl font-medium text-white/80">الطلبات</h1>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {STATUSES.map(s => (
          <button key={s.value} onClick={() => { setStatusFilter(s.value); setPage(1) }}
            className={`text-[10px] tracking-widest border px-3 py-1.5 transition-all ${statusFilter === s.value ? 'border-gold bg-gold/10 text-gold' : 'border-gold/15 text-white/30 hover:border-gold/40 hover:text-white/50'}`}>
            {s.label}
          </button>
        ))}
        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
          placeholder="بحث برقم الطلب أو الاسم..."
          className="input-luxury flex-1 max-w-64 py-1.5 text-xs" />
        <div className="text-xs text-white/30 flex items-center">{total} طلب</div>
      </div>

      {/* Table */}
      <div className="border border-gold/15 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold/10 bg-dark-100">
                {['رقم الطلب', 'العميل', 'التاريخ', 'المجموع', 'طريقة الدفع', 'الحالة', 'إجراء'].map(h => (
                  <th key={h} className="text-right px-4 py-3 text-[10px] tracking-widest text-white/30 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-gold/5">
                  {[1,2,3,4,5,6,7].map(j => <td key={j} className="px-4 py-4"><div className="skeleton h-4 w-full" /></td>)}
                </tr>
              )) : orders.map(order => (
                <tr key={order.id} className="border-b border-gold/5 hover:bg-white/2 transition-colors">
                  <td className="px-4 py-3">
                    <span className="text-xs font-medium text-gold">#{order.orderNumber}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-white/60">
                    <p>{order.shippingName ?? order.user?.name ?? 'زائر'}</p>
                    <p className="text-white/30">{order.guestEmail ?? order.user?.email}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-white/40">{formatDate(order.createdAt)}</td>
                  <td className="px-4 py-3 text-sm font-bold text-gold">{formatPrice(order.total)}</td>
                  <td className="px-4 py-3 text-[10px] text-white/30">{order.paymentMethod?.replace(/_/g, ' ')}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] tracking-widest border px-2 py-0.5 ${getOrderStatusColor(order.status)}`}>{getOrderStatusLabel(order.status)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => { setSelectedOrder(order); setNewStatus(order.status) }}
                      className="text-[10px] text-gold/70 hover:text-gold border border-gold/20 px-2 py-1 hover:border-gold/50 transition-all">
                      تحديث
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {Math.ceil(total / LIMIT) > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: Math.min(Math.ceil(total / LIMIT), 8) }, (_, i) => i + 1).map(p => (
            <button key={p} onClick={() => setPage(p)}
              className={`w-8 h-8 text-xs border transition-all ${p === page ? 'border-gold bg-gold text-dark' : 'border-gold/20 text-white/40 hover:border-gold/50'}`}>{p}</button>
          ))}
        </div>
      )}

      {/* Update status modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedOrder(null)} />
          <div className="relative z-10 bg-dark-50 border border-gold/20 w-full max-w-md p-6 animate-scale-in">
            <h2 className="text-lg font-medium text-white/80 mb-5">تحديث الطلب #{selectedOrder.orderNumber}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">الحالة الجديدة</label>
                <select value={newStatus} onChange={e => setNewStatus(e.target.value)} className="input-luxury w-full">
                  {STATUSES.filter(s => s.value).map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              {(newStatus === 'SHIPPED') && (
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">رقم التتبع</label>
                  <input value={trackingNum} onChange={e => setTrackingNum(e.target.value)} className="input-luxury w-full" placeholder="SAH-SHIP-XXXX" />
                </div>
              )}
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">ملاحظة (اختياري)</label>
                <input value={statusNote} onChange={e => setStatusNote(e.target.value)} className="input-luxury w-full" placeholder="ملاحظة للعميل..." />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleUpdateStatus} disabled={updating}
                className="flex-1 py-3 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors disabled:opacity-60">
                {updating ? '...' : 'تحديث'}
              </button>
              <button onClick={() => setSelectedOrder(null)} className="flex-1 py-3 border border-gold/20 text-white/50 text-xs tracking-widest hover:border-gold/50 transition-colors">
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
