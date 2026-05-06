'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Image from 'next/image'
import { useCartStore } from '@/store/cart.store'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { formatPrice, CITIES_SA, PAYMENT_METHODS } from '@/lib/utils'
import { checkoutSchema, type CheckoutInput } from '@/lib/validations'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getSubtotal, getDiscount, getShipping, getTax, getTotal, couponCode, clearCart } = useCartStore()
  const [submitting, setSubmitting] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<CheckoutInput['paymentMethod']>('CASH_ON_DELIVERY')

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: 'CASH_ON_DELIVERY' },
  })

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-dark pt-28 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/40 text-lg mb-4">سلتك فارغة</p>
          <Button variant="primary" onClick={() => router.push('/')}>العودة للتسوق</Button>
        </div>
      </div>
    )
  }

  const subtotal = getSubtotal()
  const discount = getDiscount()
  const shipping = getShipping()
  const tax = getTax()
  const total = getTotal()

  const onSubmit = async (data: CheckoutInput) => {
    setSubmitting(true)
    try {
      const cartItems = items.map(i => ({ productId: i.productId, variantId: i.variantId, quantity: i.quantity }))
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, paymentMethod, couponCode, cartItems }),
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.error)
      clearCart()
      router.push(`/checkout/success?order=${result.order.orderNumber}`)
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'حدث خطأ، حاولي مرة أخرى')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8">
        <div className="flex items-center gap-3 mb-10">
          <button onClick={() => router.back()} className="text-white/40 hover:text-gold transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <h1 className="font-serif text-3xl italic text-gold">إتمام الطلب</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10">
            {/* Left: forms */}
            <div className="space-y-8">
              {/* Personal info */}
              <div className="border border-gold/15 p-6">
                <h2 className="text-sm tracking-widest text-white/70 mb-6 pb-3 border-b border-gold/10">المعلومات الشخصية</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="الاسم الكامل" placeholder="نورة الأحمدي" error={errors.fullName?.message} {...register('fullName')} />
                  <Input label="رقم الهاتف" placeholder="05xxxxxxxx" error={errors.phone?.message} {...register('phone')} />
                  <Input label="البريد الإلكتروني" type="email" placeholder="example@email.com" className="sm:col-span-2" error={errors.email?.message} {...register('email')} />
                </div>
              </div>

              {/* Shipping */}
              <div className="border border-gold/15 p-6">
                <h2 className="text-sm tracking-widest text-white/70 mb-6 pb-3 border-b border-gold/10">عنوان الشحن</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-widest text-gold/80 mb-2">المدينة</label>
                    <select {...register('city')} className="input-luxury w-full">
                      <option value="">اختاري المدينة</option>
                      {CITIES_SA.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.city && <p className="mt-1.5 text-xs text-red-400">{errors.city.message}</p>}
                  </div>
                  <Input label="الحي" placeholder="حي النرجس" {...register('district')} />
                  <Input label="الشارع والمبنى" placeholder="شارع الملك فهد، مبنى 12" className="sm:col-span-2" error={errors.street?.message} {...register('street')} />
                  <Input label="الرمز البريدي (اختياري)" placeholder="12345" {...register('zipCode')} />
                  <Input label="ملاحظات (اختياري)" placeholder="تعليمات التوصيل" {...register('notes')} />
                </div>
              </div>

              {/* Payment */}
              <div className="border border-gold/15 p-6">
                <h2 className="text-sm tracking-widest text-white/70 mb-6 pb-3 border-b border-gold/10">طريقة الدفع</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                  {PAYMENT_METHODS.map(m => (
                    <button key={m.id} type="button" onClick={() => setPaymentMethod(m.id as CheckoutInput['paymentMethod'])}
                      className={`p-4 border text-center transition-all ${paymentMethod === m.id ? 'border-gold bg-gold/5' : 'border-gold/15 hover:border-gold/40'}`}>
                      <div className="text-2xl mb-2">{m.icon}</div>
                      <div className={`text-xs tracking-wide ${paymentMethod === m.id ? 'text-gold' : 'text-white/40'}`}>{m.nameAr}</div>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'CREDIT_CARD' && (
                  <div className="space-y-3 border border-gold/15 p-4">
                    <Input label="رقم البطاقة" placeholder="**** **** **** ****" maxLength={19} />
                    <div className="grid grid-cols-2 gap-3">
                      <Input label="تاريخ الانتهاء" placeholder="MM/YY" />
                      <Input label="CVV" placeholder="***" maxLength={4} />
                    </div>
                  </div>
                )}

                {paymentMethod === 'BANK_TRANSFER' && (
                  <div className="bg-dark-100 border border-gold/10 p-4">
                    <p className="text-xs tracking-widest text-gold mb-3">تفاصيل الحساب البنكي</p>
                    <div className="text-xs text-white/50 space-y-1 leading-relaxed">
                      <p>البنك: بنك الراجحي</p>
                      <p>رقم الحساب: SA12 8000 0000 6080 1016 7519</p>
                      <p>اسم الحساب: سحر للعطور والجمال</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Order summary */}
            <div>
              <div className="border border-gold/15 p-6 sticky top-24">
                <h2 className="text-sm tracking-widest text-white/70 mb-5 pb-3 border-b border-gold/10">ملخص الطلب</h2>

                {/* Items */}
                <div className="space-y-4 mb-5 max-h-64 overflow-y-auto">
                  {items.map(item => {
                    const price = item.variant?.price ?? item.product.price
                    const img = item.product.images?.find(i => i.isPrimary) ?? item.product.images?.[0]
                    return (
                      <div key={`${item.productId}-${item.variantId}`} className="flex gap-3">
                        <div className="w-14 h-16 bg-dark-100 shrink-0 relative">
                          {img && <Image src={img.url} alt={item.product.nameAr} fill className="object-cover" />}
                          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold text-dark text-[9px] flex items-center justify-center font-bold">{item.quantity}</span>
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

                {/* Coupon display */}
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
                    <span>الشحن</span><span>{shipping === 0 ? 'مجاني ✦' : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-white/40">
                    <span>ضريبة القيمة المضافة (15%)</span><span>{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base text-white pt-2 border-t border-gold/10">
                    <span>الإجمالي</span><span className="text-gold">{formatPrice(total)}</span>
                  </div>
                </div>

                <Button type="submit" variant="primary" fullWidth size="lg" loading={submitting} className="mt-6">
                  تأكيد الطلب ✦
                </Button>

                <p className="text-[10px] text-white/20 text-center mt-3 leading-relaxed">
                  بالضغط على &apos;تأكيد الطلب&apos; أنتِ توافقين على الشروط والأحكام
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
