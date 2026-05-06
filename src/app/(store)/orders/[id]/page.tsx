'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import Link from 'next/link'
import { formatPrice, formatDate, getOrderStatusLabel, getOrderStatusColor, getPaymentMethodLabel } from '@/lib/utils'
import type { Order, OrderStatus } from '@/types'

const STATUS_FLOW: OrderStatus[] = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED']
const STATUS_ICONS: Record<OrderStatus, string> = {
  PENDING: '◻', CONFIRMED: '✓', PROCESSING: '◈', SHIPPED: '▷',
  DELIVERED: '★', CANCELLED: '✕', REFUNDED: '↺',
}

export default function OrderDetailPage() {
  const { id } = useParams() as { id: string }
  const router = useRouter()
  const { status } = useSession()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') { router.push('/login'); return }
    if (status === 'loading') return
    fetch(`/api/orders/${id}`)
      .then(r => r.ok ? r.json() : null)
      .then(data => setOrder(data))
      .finally(() => setLoading(false))
  }, [id, status, router])

  if (loading) return (
    <div className="min-h-screen bg-dark pt-28 flex items-center justify-center">
      <div className="w-8 h-8 border border-gold/30 border-t-gold rounded-full animate-spin" />
    </div>
  )

  if (!order) return (
    <div className="min-h-screen bg-dark pt-28 flex flex-col items-center justify-center text-center px-6">
      <p className="text-white/40 text-lg mb-4">الطلب غير موجود</p>
      <Link href="/account" className="text-gold border border-gold/30 px-6 py-2.5 text-xs tracking-widest hover:bg-gold hover:text-dark transition-all">
        طلباتي
      </Link>
    </div>
  )

  const currentStepIdx = STATUS_FLOW.indexOf(order.status)

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-8">
        {/* Back */}
        <button onClick={() => router.back()} className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors mb-8 text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" d="M15 19l-7-7 7-7"/>
          </svg>
          العودة للطلبات
        </button>

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8 pb-6 border-b border-gold/10">
          <div>
            <p className="text-[10px] tracking-[4px] text-gold/60 mb-2">ORDER DETAILS</p>
            <h1 className="text-2xl font-medium text-white/80">#{order.orderNumber}</h1>
            <p className="text-sm text-white/30 mt-1">{formatDate(order.createdAt, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <span className={`text-xs tracking-widest border px-4 py-1.5 ${getOrderStatusColor(order.status)}`}>
            {getOrderStatusLabel(order.status)}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: items + tracking */}
          <div className="lg:col-span-2 space-y-6">
            {/* Items */}
            <div className="border border-gold/15 overflow-hidden">
              <div className="px-5 py-4 border-b border-gold/10">
                <p className="text-xs tracking-widest text-white/50">المنتجات ({order.items?.length ?? 0})</p>
              </div>
              <div>
                {order.items?.map(item => (
                  <div key={item.id} className="flex gap-4 px-5 py-4 border-b border-gold/5 last:border-0">
                    <div className="w-16 h-20 bg-dark-100 relative shrink-0 overflow-hidden">
                      {item.image
                        ? <Image src={item.image} alt={item.nameAr} fill className="object-cover" />
                        : <div className="w-full h-full flex items-center justify-center text-white/10 text-xl">✦</div>
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white/80 mb-1">{item.nameAr}</p>
                      <p className="text-xs text-white/30">الكمية: {item.quantity}</p>
                      <p className="text-xs text-white/30">{formatPrice(item.price)} / قطعة</p>
                    </div>
                    <p className="text-sm font-bold text-gold shrink-0">{formatPrice(item.subtotal)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Status timeline */}
            {!['CANCELLED', 'REFUNDED'].includes(order.status) && (
              <div className="border border-gold/15 p-6">
                <p className="text-xs tracking-widest text-white/50 mb-6">تتبع الطلب</p>
                <div className="relative">
                  <div className="absolute top-6 right-6 bottom-6 w-px bg-gold/10" />
                  <div className="absolute top-6 right-6 w-px bg-gold/60 transition-all duration-1000"
                    style={{ height: `${Math.max(0, currentStepIdx) * (100 / (STATUS_FLOW.length - 1))}%` }} />
                  {STATUS_FLOW.map((step, i) => {
                    const done = i <= currentStepIdx
                    const active = i === currentStepIdx
                    const log = order.statusLogs?.find(l => l.status === step)
                    return (
                      <div key={step} className="flex gap-5 pb-7 last:pb-0 relative">
                        <div className={`w-12 h-12 flex items-center justify-center border-2 shrink-0 z-10 text-base transition-all ${
                          active ? 'bg-gold border-gold text-dark' :
                          done ? 'bg-gold/15 border-gold/60 text-gold' :
                          'bg-dark-100 border-gold/15 text-white/20'
                        }`}>
                          {STATUS_ICONS[step]}
                        </div>
                        <div className="pt-2">
                          <p className={`text-sm font-medium ${active ? 'text-gold' : done ? 'text-white/70' : 'text-white/25'}`}>
                            {getOrderStatusLabel(step)}
                          </p>
                          {log && <p className="text-xs text-white/25 mt-0.5">{formatDate(log.createdAt, { hour: '2-digit', minute: '2-digit' })}</p>}
                          {log?.note && <p className="text-xs text-white/40 mt-0.5 italic">{log.note}</p>}
                        </div>
                      </div>
                    )
                  })}
                </div>
                {order.trackingNumber && (
                  <div className="mt-5 pt-5 border-t border-gold/10">
                    <p className="text-xs text-white/30 mb-1">رقم تتبع الشحن</p>
                    <p className="font-mono text-gold tracking-widest">{order.trackingNumber}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: summary */}
          <div className="space-y-4">
            {/* Financial summary */}
            <div className="border border-gold/15 p-5">
              <p className="text-xs tracking-widest text-white/50 mb-4 pb-3 border-b border-gold/10">ملخص الدفع</p>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-white/40"><span>المجموع الفرعي</span><span>{formatPrice(order.subtotal)}</span></div>
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-green-400"><span>الخصم</span><span>- {formatPrice(order.discountAmount)}</span></div>
                )}
                <div className="flex justify-between text-white/40"><span>الشحن</span><span>{order.shippingCost === 0 ? 'مجاني' : formatPrice(order.shippingCost)}</span></div>
                <div className="flex justify-between text-white/40"><span>الضريبة (15%)</span><span>{formatPrice(order.taxAmount)}</span></div>
                <div className="flex justify-between font-bold text-base text-white border-t border-gold/10 pt-2.5">
                  <span>الإجمالي</span><span className="text-gold">{formatPrice(order.total)}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gold/10">
                <p className="text-[10px] text-white/25 mb-1">طريقة الدفع</p>
                <p className="text-xs text-white/60">{getPaymentMethodLabel(order.paymentMethod)}</p>
              </div>
            </div>

            {/* Shipping address */}
            {order.shippingName && (
              <div className="border border-gold/15 p-5">
                <p className="text-xs tracking-widest text-white/50 mb-3 pb-3 border-b border-gold/10">عنوان الشحن</p>
                <p className="text-sm text-white/70 font-medium mb-1">{order.shippingName}</p>
                <p className="text-xs text-white/40 leading-relaxed">
                  {order.shippingStreet}<br />
                  {order.shippingDistrict && `${order.shippingDistrict}، `}{order.shippingCity}
                </p>
                <p className="text-xs text-white/30 mt-1">{order.shippingPhone}</p>
              </div>
            )}

            {/* Notes */}
            {order.notes && (
              <div className="border border-gold/15 p-5">
                <p className="text-xs tracking-widest text-white/50 mb-2">ملاحظات</p>
                <p className="text-xs text-white/40">{order.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
