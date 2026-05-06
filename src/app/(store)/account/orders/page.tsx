'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import OrderCard from '@/components/account/OrderCard'
import { OrderCardSkeleton } from '@/components/ui/Skeleton'
import type { Order } from '@/types'

export default function OrdersPage() {
  const { status } = useSession()
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') { router.push('/login?redirect=/account/orders'); return }
    if (status === 'loading') return
    fetch('/api/orders')
      .then(r => r.json())
      .then(setOrders)
      .finally(() => setLoading(false))
  }, [status, router])

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-6 md:px-12 py-8">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.push('/account')} className="text-white/40 hover:text-gold transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <h1 className="font-serif text-3xl italic text-gold">سجل الطلبات</h1>
        </div>

        {loading ? (
          <div className="space-y-4">{[1,2,3].map(i => <OrderCardSkeleton key={i} />)}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 border border-gold/10">
            <div className="text-3xl mb-4 text-white/10">◻</div>
            <p className="text-white/30 mb-4">لا توجد طلبات بعد</p>
            <Link href="/" className="text-xs text-gold border border-gold/30 px-6 py-2.5 hover:bg-gold hover:text-dark transition-all tracking-widest">
              ابدئي التسوق
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <Link key={order.id} href={`/orders/${order.id}`}>
                <OrderCard order={order} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
