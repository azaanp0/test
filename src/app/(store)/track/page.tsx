'use client'
import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { formatDate, formatPrice, getOrderStatusLabel } from '@/lib/utils'
import type { Order, OrderStatus } from '@/types'

const STATUS_STEPS: { status: OrderStatus; label: string; icon: string }[] = [
  { status: 'PENDING', label: 'تم استلام الطلب', icon: '◻' },
  { status: 'CONFIRMED', label: 'تم تأكيد الطلب', icon: '✓' },
  { status: 'PROCESSING', label: 'قيد التحضير', icon: '◈' },
  { status: 'SHIPPED', label: 'في الطريق إليكِ', icon: '▷' },
  { status: 'DELIVERED', label: 'تم التسليم', icon: '★' },
]

const STATUS_ORDER: OrderStatus[] = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED']

function TrackContent() {
  const searchParams = useSearchParams()
  const [orderNumber, setOrderNumber] = useState(searchParams.get('order') ?? '')
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleTrack = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!orderNumber.trim()) return
    setLoading(true); setError(''); setOrder(null)
    try {
      const res = await fetch(`/api/orders/track?orderNumber=${encodeURIComponent(orderNumber.trim())}`)
      if (!res.ok) { setError('الطلب غير موجود، تحققي من رقم الطلب'); return }
      const data = await res.json()
      setOrder(data)
    } catch { setError('حدث خطأ في الاتصال') }
    finally { setLoading(false) }
  }

  // Auto-search if order param provided
  useState(() => { if (searchParams.get('order')) handleTrack() })

  const currentIdx = order ? STATUS_ORDER.indexOf(order.status) : -1

  return (
    <div className="min-h-screen bg-dark pt-28 pb-16">
      <div className="max-w-2xl mx-auto px-6">
        <div className="mb-12 text-center">
          <p className="text-[11px] tracking-[6px] text-gold mb-3">ORDER TRACKING</p>
          <h1 className="font-serif text-4xl italic text-white mb-2">تتبع طلبكِ</h1>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>

        {/* Search form */}
        <form onSubmit={handleTrack} className="flex mb-12">
          <input
            value={orderNumber}
            onChange={e => setOrderNumber(e.target.value)}
            placeholder="رقم الطلب (مثال: SAH-2025123456)"
            className="flex-1 input-luxury border-l-0"
          />
          <button type="submit" disabled={loading}
            className="px-6 bg-gold text-dark text-xs font-medium tracking-widest hover:bg-gold/90 transition-colors disabled:opacity-60 shrink-0 border border-gold">
            {loading ? '...' : 'تتبع'}
          </button>
        </form>

        {error && (
          <div className="border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-400 text-center mb-8">{error}</div>
        )}

        {order && (
          <div className="animate-fade-up">
            {/* Order card */}
            <div className="border border-gold/20 p-5 mb-8 bg-dark-50">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">رقم الطلب</p>
                  <p className="text-lg font-medium text-white">#{order.orderNumber}</p>
                </div>
                <div className="text-left">
                  <p className="text-[10px] tracking-[4px] text-white/30 mb-1">تاريخ الطلب</p>
                  <p className="text-sm text-white/60">{formatDate(order.createdAt)}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-gold/10 pt-4 text-center">
                <div>
                  <p className="text-xs text-white/30 mb-1">المنتجات</p>
                  <p className="text-sm text-white/70">{order.items?.length ?? 0} منتج</p>
                </div>
                <div>
                  <p className="text-xs text-white/30 mb-1">الإجمالي</p>
                  <p className="text-sm font-bold text-gold">{formatPrice(order.total)}</p>
                </div>
                <div>
                  <p className="text-xs text-white/30 mb-1">الحالة</p>
                  <p className="text-sm text-gold">{getOrderStatusLabel(order.status)}</p>
                </div>
              </div>
            </div>

            {/* Steps */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute top-0 bottom-0 right-6 w-px bg-gold/10" />
              {/* Progress line */}
              <div className="absolute top-0 right-6 w-px bg-gold transition-all duration-1000"
                style={{ height: `${Math.max(0, currentIdx) * (100 / (STATUS_STEPS.length - 1))}%` }} />

              {STATUS_STEPS.map((step, i) => {
                const done = i <= currentIdx
                const active = i === currentIdx
                const log = order.statusLogs?.find(l => l.status === step.status)
                return (
                  <div key={step.status} className="flex gap-6 pb-8 relative">
                    <div className={`w-12 h-12 flex items-center justify-center border-2 shrink-0 transition-all relative z-10 text-lg ${
                      active ? 'bg-gold border-gold text-dark' :
                      done ? 'bg-gold/20 border-gold/60 text-gold' :
                      'bg-dark-100 border-gold/15 text-white/20'
                    }`}>
                      {step.icon}
                    </div>
                    <div className="flex-1 pt-2">
                      <p className={`text-sm font-medium transition-colors ${active ? 'text-gold' : done ? 'text-white/70' : 'text-white/25'}`}>
                        {step.label}
                      </p>
                      {log && <p className="text-xs text-white/30 mt-1">{formatDate(log.createdAt, { hour: '2-digit', minute: '2-digit' })}</p>}
                      {log?.note && <p className="text-xs text-white/40 mt-1 italic">{log.note}</p>}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Tracking number */}
            {order.trackingNumber && (
              <div className="border border-gold/15 p-4 mt-6 bg-dark-50">
                <p className="text-xs text-white/30 mb-1">رقم تتبع الشحن</p>
                <p className="text-gold font-medium tracking-widest">{order.trackingNumber}</p>
              </div>
            )}

            {/* Shipping info */}
            {order.shippingName && (
              <div className="border border-gold/10 p-4 mt-4">
                <p className="text-xs text-white/30 mb-2 tracking-widest">عنوان التوصيل</p>
                <p className="text-sm text-white/60">{order.shippingName} — {order.shippingPhone}</p>
                <p className="text-sm text-white/50">{order.shippingStreet}، {order.shippingDistrict && `${order.shippingDistrict}، `}{order.shippingCity}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dark" />}>
      <TrackContent />
    </Suspense>
  )
}
