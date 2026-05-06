import Link from 'next/link'
import { formatPrice, formatDate, getOrderStatusLabel, getOrderStatusColor } from '@/lib/utils'
import type { Order } from '@/types'

interface OrderCardProps {
  order: Order
}

export default function OrderCard({ order }: OrderCardProps) {
  return (
    <div className="border border-gold/10 p-5 hover:border-gold/25 transition-all">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-sm font-medium text-gold tracking-widest">#{order.orderNumber}</p>
          <p className="text-xs text-white/30 mt-1">{formatDate(order.createdAt)}</p>
        </div>
        <span className={`text-[10px] tracking-widest border px-3 py-1 ${getOrderStatusColor(order.status)}`}>
          {getOrderStatusLabel(order.status)}
        </span>
      </div>

      <div className="text-xs text-white/40 mb-3 line-clamp-1">
        {order.items?.map(i => i.nameAr).join('، ')}
      </div>

      <div className="flex justify-between items-center">
        <div className="text-xs text-white/30">
          {order.items?.length ?? 0} منتج
          {order.shippingCity && ` · ${order.shippingCity}`}
        </div>
        <span className="text-lg font-bold text-gold">{formatPrice(order.total)}</span>
      </div>

      {order.trackingNumber && (
        <div className="mt-3 pt-3 border-t border-gold/10 flex justify-between items-center">
          <span className="text-xs text-white/30">رقم التتبع: <span className="text-gold font-mono">{order.trackingNumber}</span></span>
          <Link href={`/track?order=${order.orderNumber}`} className="text-[10px] text-gold border border-gold/30 px-2 py-0.5 hover:bg-gold hover:text-dark transition-all">
            تتبع
          </Link>
        </div>
      )}
    </div>
  )
}
