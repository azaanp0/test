'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useCartStore } from '@/store/cart.store'
import { formatPrice } from '@/lib/utils'
import Button from '@/components/ui/Button'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getDiscount, getShipping, getTax, getTotal, couponCode, applyCoupon, removeCoupon } = useCartStore()
  const [couponInput, setCouponInput] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)

  const subtotal = getSubtotal()
  const discount = getDiscount()
  const shipping = getShipping()
  const tax = getTax()
  const total = getTotal()

  const handleCoupon = async () => {
    if (!couponInput.trim()) return
    setCouponLoading(true)
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponInput.toUpperCase(), subtotal }),
      })
      const data = await res.json()
      if (data.success) {
        applyCoupon(data.coupon.code, data.coupon.value, data.coupon.type)
        toast.success(`✓ تم تطبيق كود الخصم`)
        setCouponInput('')
      } else {
        toast.error(data.error)
      }
    } catch { toast.error('خطأ في التحقق من الكود') }
    finally { setCouponLoading(false) }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-dark pt-28 flex flex-col items-center justify-center text-center px-6">
        <div className="w-20 h-20 border border-gold/20 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-gold/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
        </div>
        <h1 className="font-serif text-3xl italic text-white/70 mb-3">سلتك فارغة</h1>
        <p className="text-white/30 text-sm mb-8">أضيفي منتجاتك المفضلة وابدئي التسوق</p>
        <Link href="/"><Button variant="primary" size="lg">تصفحي المنتجات</Button></Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8">
        <h1 className="font-serif text-3xl italic text-gold mb-8">سلة التسوق ({items.length})</h1>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
          {/* Items */}
          <div>
            <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] text-[10px] tracking-widest text-white/25 border-b border-gold/10 pb-3 mb-4">
              <span>المنتج</span><span className="text-center">السعر</span><span className="text-center">الكمية</span><span className="text-center">الإجمالي</span>
            </div>
            {items.map(item => {
              const price = item.variant?.price ?? item.product.price
              const img = item.product.images?.find(i => i.isPrimary) ?? item.product.images?.[0]
              return (
                <div key={`${item.productId}-${item.variantId}`}
                  className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-4 items-center py-5 border-b border-gold/8">
                  {/* Product */}
                  <div className="flex gap-4">
                    <div className="w-20 h-24 bg-dark-100 shrink-0 relative overflow-hidden">
                      {img && <Image src={img.url} alt={item.product.nameAr} fill className="object-cover" />}
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[2px] text-gold/60 mb-1">{item.product.brand}</p>
                      <Link href={`/products/${item.product.slug}`} className="text-sm font-medium text-white/80 hover:text-gold transition-colors">
                        {item.product.nameAr}
                      </Link>
                      {item.variant && <p className="text-xs text-white/30 mt-1">{item.variant.nameAr}</p>}
                      <button onClick={() => removeItem(item.productId, item.variantId)} className="text-xs text-red-400/50 hover:text-red-400 transition-colors mt-2">
                        ✕ حذف
                      </button>
                    </div>
                  </div>
                  {/* Price */}
                  <div className="text-center text-sm text-gold font-medium">{formatPrice(price)}</div>
                  {/* Qty */}
                  <div className="flex items-center justify-center">
                    <div className="flex items-center border border-gold/20">
                      <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors">−</button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors">+</button>
                    </div>
                  </div>
                  {/* Subtotal */}
                  <div className="text-center text-base font-bold text-gold">{formatPrice(price * item.quantity)}</div>
                </div>
              )
            })}
          </div>

          {/* Summary */}
          <div>
            <div className="border border-gold/15 p-6 sticky top-24">
              <h2 className="text-sm tracking-widest text-white/60 mb-5 pb-3 border-b border-gold/10">ملخص الطلب</h2>
              {/* Coupon */}
              <div className="mb-5">
                {couponCode ? (
                  <div className="flex justify-between items-center py-2 px-3 bg-gold/5 border border-gold/20">
                    <span className="text-xs text-gold">✓ {couponCode}</span>
                    <button onClick={removeCoupon} className="text-xs text-white/30 hover:text-red-400 transition-colors">إزالة</button>
                  </div>
                ) : (
                  <div className="flex border border-gold/20">
                    <input value={couponInput} onChange={e => setCouponInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleCoupon()}
                      placeholder="كود الخصم" className="flex-1 bg-transparent px-3 py-2.5 text-xs text-white placeholder-white/30 outline-none" />
                    <button onClick={handleCoupon} disabled={couponLoading}
                      className="px-4 py-2.5 text-xs text-gold border-r border-gold/20 hover:bg-gold hover:text-dark transition-all tracking-widest disabled:opacity-50 shrink-0">
                      {couponLoading ? '...' : 'تطبيق'}
                    </button>
                  </div>
                )}
              </div>
              {/* Totals */}
              <div className="space-y-2.5 mb-5">
                <div className="flex justify-between text-xs text-white/40"><span>المجموع الفرعي</span><span>{formatPrice(subtotal)}</span></div>
                {discount > 0 && <div className="flex justify-between text-xs text-green-400"><span>الخصم</span><span>- {formatPrice(discount)}</span></div>}
                <div className="flex justify-between text-xs text-white/40"><span>الشحن</span><span>{shipping === 0 ? 'مجاني ✦' : formatPrice(shipping)}</span></div>
                <div className="flex justify-between text-xs text-white/40"><span>ضريبة (15%)</span><span>{formatPrice(tax)}</span></div>
                <div className="flex justify-between font-bold text-base text-white pt-3 border-t border-gold/10">
                  <span>الإجمالي</span><span className="text-gold">{formatPrice(total)}</span>
                </div>
              </div>
              <Link href="/checkout">
                <Button variant="primary" fullWidth size="lg">إتمام الطلب ←</Button>
              </Link>
              <Link href="/" className="block text-center text-xs text-white/30 hover:text-gold mt-3 transition-colors">
                متابعة التسوق
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
