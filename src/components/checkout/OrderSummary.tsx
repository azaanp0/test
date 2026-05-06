import Image from 'next/image'
import { useCartStore } from '@/store/cart.store'
import { formatPrice } from '@/lib/utils'

interface OrderSummaryProps {
  couponCode?: string
}

export default function OrderSummary({ couponCode }: OrderSummaryProps) {
  const { items, getSubtotal, getDiscount, getShipping, getTax, getTotal } = useCartStore()
  const subtotal = getSubtotal()
  const discount = getDiscount()
  const shipping = getShipping()
  const tax = getTax()
  const total = getTotal()

  return (
    <div className="border border-gold/15 p-6">
      <h2 className="text-sm tracking-widest text-white/60 mb-5 pb-3 border-b border-gold/10">ملخص الطلب</h2>

      {/* Items */}
      <div className="space-y-4 mb-5 max-h-64 overflow-y-auto no-scrollbar">
        {items.map(item => {
          const price = item.variant?.price ?? item.product.price
          const img = item.product.images?.find(i => i.isPrimary) ?? item.product.images?.[0]
          return (
            <div key={`${item.productId}-${item.variantId}`} className="flex gap-3">
              <div className="w-14 h-16 bg-dark-100 shrink-0 relative overflow-hidden">
                {img && <Image src={img.url} alt={item.product.nameAr} fill className="object-cover" />}
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold text-dark text-[9px] flex items-center justify-center font-bold rounded-full">
                  {item.quantity}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white/70 line-clamp-2 leading-snug">{item.product.nameAr}</p>
                {item.variant && <p className="text-[10px] text-white/30 mt-0.5">{item.variant.nameAr}</p>}
              </div>
              <p className="text-sm text-gold shrink-0 font-medium">{formatPrice(price * item.quantity)}</p>
            </div>
          )
        })}
      </div>

      {couponCode && (
        <div className="bg-gold/5 border border-gold/20 px-3 py-2 mb-4 flex justify-between">
          <span className="text-xs text-gold">✓ كود: {couponCode}</span>
          <span className="text-xs text-green-400">- {formatPrice(discount)}</span>
        </div>
      )}

      {/* Totals */}
      <div className="space-y-2.5 border-t border-gold/10 pt-4">
        <div className="flex justify-between text-xs text-white/40">
          <span>المجموع الفرعي</span><span>{formatPrice(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-xs text-green-400">
            <span>الخصم</span><span>- {formatPrice(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-xs text-white/40">
          <span>الشحن</span>
          <span>{shipping === 0 ? <span className="text-gold">مجاني ✦</span> : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between text-xs text-white/40">
          <span>ضريبة القيمة المضافة (15%)</span><span>{formatPrice(tax)}</span>
        </div>
        <div className="flex justify-between font-bold text-base text-white pt-2 border-t border-gold/10">
          <span>الإجمالي</span><span className="text-gold">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  )
}
