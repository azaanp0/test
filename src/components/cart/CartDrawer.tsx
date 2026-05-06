'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Drawer from '@/components/ui/Drawer'
import Button from '@/components/ui/Button'
import { useCartStore } from '@/store/cart.store'
import { formatPrice } from '@/lib/utils'
import toast from 'react-hot-toast'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, clearCart, couponCode, applyCoupon, removeCoupon, getSubtotal, getDiscount, getShipping, getTax, getTotal } = useCartStore()
  const [couponInput, setCouponInput] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)

  const subtotal = getSubtotal()
  const discount = getDiscount()
  const shipping = getShipping()
  const tax = getTax()
  const total = getTotal()

  const handleApplyCoupon = async () => {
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
        toast.success(`✓ تم تطبيق كود الخصم: ${data.coupon.nameAr}`)
        setCouponInput('')
      } else {
        toast.error(data.error)
      }
    } catch { toast.error('خطأ في التحقق من الكود') }
    finally { setCouponLoading(false) }
  }

  return (
    <Drawer isOpen={isOpen} onClose={onClose} side="left" title="سلة التسوق" width="w-[440px] max-w-full">
      <div className="flex flex-col h-full">
        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-16 h-16 border border-gold/20 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-gold/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
              </div>
              <p className="text-white/50 mb-1">سلتك فارغة</p>
              <p className="text-xs text-white/30 mb-6">أضيفي منتجات رائعة لتبدأ التسوق</p>
              <Button variant="outline" size="sm" onClick={onClose}>
                <Link href="/categories/otour">تسوقي الآن</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-0">
              {items.map(item => {
                const price = item.variant?.price ?? item.product.price
                const img = item.product.images?.find(i => i.isPrimary) ?? item.product.images?.[0]
                return (
                  <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-5 border-b border-gold/8">
                    <div className="w-20 h-24 bg-dark-100 shrink-0 relative overflow-hidden">
                      {img ? (
                        <Image src={img.url} alt={item.product.nameAr} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl text-white/10">✦</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] tracking-[2px] text-gold/60 mb-0.5">{item.product.brand}</p>
                      <p className="text-sm font-medium text-white/80 leading-snug mb-1 line-clamp-2">{item.product.nameAr}</p>
                      {item.variant && <p className="text-xs text-white/30 mb-2">{item.variant.nameAr}</p>}
                      <p className="text-base font-bold text-gold mb-3">{formatPrice(price * item.quantity)}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-gold/20">
                          <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors">−</button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors">+</button>
                        </div>
                        <button onClick={() => removeItem(item.productId, item.variantId)} className="text-white/30 hover:text-red-400 transition-colors text-xs">
                          ✕ حذف
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gold/10 px-6 pt-4 pb-6 flex-shrink-0 space-y-4">
            {/* Coupon */}
            <div>
              {couponCode ? (
                <div className="flex items-center justify-between py-2 px-3 bg-gold/5 border border-gold/20">
                  <span className="text-xs text-gold">✓ كود: {couponCode}</span>
                  <button onClick={removeCoupon} className="text-xs text-white/40 hover:text-red-400 transition-colors">إزالة</button>
                </div>
              ) : (
                <div className="flex border border-gold/20">
                  <input
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                    placeholder="كود الخصم"
                    className="flex-1 bg-transparent px-4 py-2.5 text-xs text-white placeholder-white/30 outline-none"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    disabled={couponLoading}
                    className="px-4 py-2.5 text-xs text-gold border-r border-gold/20 hover:bg-gold hover:text-dark transition-all tracking-widest disabled:opacity-50 shrink-0"
                  >
                    {couponLoading ? '...' : 'تطبيق'}
                  </button>
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-white/50">
                <span>المجموع الفرعي</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>الخصم</span>
                  <span>- {formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-white/50">
                <span>الشحن</span>
                <span>{shipping === 0 ? 'مجاني' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>ضريبة القيمة المضافة (15%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-gold/10">
                <span>الإجمالي</span>
                <span className="text-gold">{formatPrice(total)}</span>
              </div>
            </div>

            <Link href="/checkout" onClick={onClose}>
              <Button variant="primary" fullWidth size="lg">
                إتمام الطلب ←
              </Button>
            </Link>
            <Link href="/cart" onClick={onClose} className="block text-center text-xs text-white/30 hover:text-gold transition-colors">
              عرض السلة
            </Link>
          </div>
        )}
      </div>
    </Drawer>
  )
}
